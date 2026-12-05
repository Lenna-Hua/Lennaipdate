import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { readFileSync } from "fs";
import { redactProjectsForBundle } from "./lib/project-redaction.js";
import { getAdminPassword, issueAdminToken } from "./lib/admin-auth.js";

const projectsSeedPath = path.resolve(import.meta.dirname, "src", "data", "projects.json");
const presentationProjectsSeedPath = path.resolve(
  import.meta.dirname,
  "src",
  "data",
  "presentation-projects.json",
);

function samePath(a: string, b: string): boolean {
  return path.normalize(a).toLowerCase() === path.normalize(b).toLowerCase();
}

/**
 * Keeps case study bodies out of the public JS bundle so password protection
 * can't be bypassed by reading the bundle. Production builds keep only card
 * fields and fetch bodies from /api/content; dev keeps public bodies so
 * `vite` works without the API.
 */
function caseStudySeedRedaction(): Plugin {
  let deferAll = false;
  return {
    name: "case-study-seed-redaction",
    enforce: "pre",
    configResolved(config) {
      deferAll = config.command === "build";
      if (config.command === "serve") {
        const env = loadEnv(config.mode, config.root, "");
        for (const [k, v] of Object.entries(env)) {
          if (process.env[k] === undefined) process.env[k] = v;
        }
      }
    },
    configureServer(server) {
      // Vite would otherwise serve api/*.ts as transformed modules (HTTP 200 + JS),
      // which breaks fetch("/api/content") and leaves the SPA on stale seeds.
      server.middlewares.use(async (req, res, next) => {
        const rawUrl = req.url ?? "";
        const pathname = rawUrl.split("?")[0] ?? "";
        if (pathname !== "/api/content" && pathname !== "/api/content/") return next();
        if (req.method && req.method !== "GET" && req.method !== "HEAD") return next();

        // Prefer local seeds when VITE_USE_LOCAL_CONTENT=1 so slideshow/content
        // demos aren’t overwritten by production until Save to site.
        const useLocalContent = process.env.VITE_USE_LOCAL_CONTENT === "1";
        if (!useLocalContent) {
          try {
            const liveUrl =
              process.env.VITE_LIVE_CONTENT_URL ||
              "https://www.lennahua.ca/api/content?meta=1";
            const upstream = await fetch(liveUrl);
            if (upstream.ok) {
              const text = await upstream.text();
              res.statusCode = 200;
              res.setHeader("Content-Type", "application/json; charset=utf-8");
              res.setHeader("Cache-Control", "no-store");
              res.end(text);
              return;
            }
          } catch {
            // Fall through to local seeds.
          }
        }

        try {
          const dataDir = path.resolve(import.meta.dirname, "src", "data");
          const sections = [
            "projects",
            "presentationProjects",
            "about",
            "experience",
            "education",
            "gallery",
            "identity",
            "contact",
            "files",
            "homepage",
            "studio",
            "appearance",
          ] as const;
          const data: Record<string, unknown> = {};
          for (const key of sections) {
            const fileName =
              key === "presentationProjects"
                ? "presentation-projects.json"
                : `${key}.json`;
            data[key] = JSON.parse(
              readFileSync(path.join(dataDir, fileName), "utf8"),
            );
          }
          const includeMeta = new URL(rawUrl, "http://localhost").searchParams.get("meta") === "1";
          const body = includeMeta ? { data, meta: {} } : data;
          res.statusCode = 200;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.setHeader("Cache-Control", "no-store");
          res.end(JSON.stringify(body));
        } catch (err) {
          console.error("[vite] /api/content seed fallback failed", err);
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "Failed to load content" }));
        }
      });

      server.middlewares.use("/api/admin/login", (req, res, next) => {
        if (req.method !== "POST") return next();
        let body = "";
        req.on("data", (chunk) => {
          body += String(chunk);
        });
        req.on("end", () => {
          try {
            const parsed = JSON.parse(body || "{}") as { password?: string };
            if (parsed.password && parsed.password === getAdminPassword()) {
              res.statusCode = 200;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ token: issueAdminToken() }));
              return;
            }
            res.statusCode = 401;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ error: "Incorrect password" }));
          } catch {
            res.statusCode = 400;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ error: "Bad request" }));
          }
        });
      });
    },
    load(id) {
      const fileId = id.split("?")[0]!;
      if (samePath(fileId, projectsSeedPath)) {
        const projects = JSON.parse(readFileSync(projectsSeedPath, "utf8")) as unknown;
        return JSON.stringify(redactProjectsForBundle(projects, deferAll));
      }
      if (samePath(fileId, presentationProjectsSeedPath)) {
        const projects = JSON.parse(
          readFileSync(presentationProjectsSeedPath, "utf8"),
        ) as unknown;
        return JSON.stringify(redactProjectsForBundle(projects, deferAll));
      }
      return null;
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [caseStudySeedRedaction(), react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "@assets": path.resolve(import.meta.dirname, "src", "assets"),
    },
    dedupe: ["react", "react-dom"],
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2020",
    reportCompressedSize: false,
    rollupOptions: {
      external: ["pg", "cloudinary", "resend", "formidable"],
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom"],
          "vendor-motion": ["framer-motion"],
          "vendor-icons": ["lucide-react"],
          "vendor-wouter": ["wouter"],
        },
      },
    },
  },
  server: {
    port: 5173,
    host: "localhost",
    proxy: {
      // Local vite has no Blob/DB — proxy uploaded case-study media to production.
      "/api/assets": {
        target: "https://www.lennahua.ca",
        changeOrigin: true,
        secure: true,
      },
    },
    watch: {
      // Prevent data-file writes from triggering a full server restart
      ignored: [
        "**/.tmp-live-content.json",
        "**/exports/**",
        "**/case-study-drafts/**",
        "**/tmp-mockup-preview/**",
        "**/docs/**",
        "**/dist/**",
      ],
    },
  },
  preview: {
    port: 4173,
    host: "localhost",
  },
});
