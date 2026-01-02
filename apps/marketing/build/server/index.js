import { jsx, jsxs } from "react/jsx-runtime";
import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@react-router/node";
import { ServerRouter, UNSAFE_withComponentProps, Outlet, useLocation, Meta, Links, ScrollRestoration, Scripts, useLoaderData } from "react-router";
import { isbot } from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { useEffect } from "react";
import "posthog-js";
import { motion } from "motion/react";
import * as LucideIcons from "lucide-react";
const streamTimeout = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, routerContext, loadContext) {
  if (request.method.toUpperCase() === "HEAD") {
    return new Response(null, {
      status: responseStatusCode,
      headers: responseHeaders
    });
  }
  return new Promise((resolve, reject) => {
    let shellRendered = false;
    let userAgent = request.headers.get("user-agent");
    let readyOption = userAgent && isbot(userAgent) || routerContext.isSpaMode ? "onAllReady" : "onShellReady";
    let timeoutId = setTimeout(
      () => abort(),
      streamTimeout + 1e3
    );
    const { pipe, abort } = renderToPipeableStream(
      /* @__PURE__ */ jsx(ServerRouter, { context: routerContext, url: request.url }),
      {
        [readyOption]() {
          shellRendered = true;
          const body = new PassThrough({
            final(callback) {
              clearTimeout(timeoutId);
              timeoutId = void 0;
              callback();
            }
          });
          const stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html");
          pipe(body);
          resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode
            })
          );
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500;
          if (shellRendered) {
            console.error(error);
          }
        }
      }
    );
  });
}
const entryServer = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: handleRequest,
  streamTimeout
}, Symbol.toStringTag, { value: "Module" }));
function Layout({
  children
}) {
  const location = useLocation();
  useEffect(() => {
  }, []);
  useEffect(() => {
  }, [location]);
  return /* @__PURE__ */ jsxs("html", {
    lang: "en",
    children: [/* @__PURE__ */ jsxs("head", {
      children: [/* @__PURE__ */ jsx("meta", {
        charSet: "utf-8"
      }), /* @__PURE__ */ jsx("meta", {
        name: "viewport",
        content: "width=device-width, initial-scale=1"
      }), /* @__PURE__ */ jsx(Meta, {}), /* @__PURE__ */ jsx(Links, {})]
    }), /* @__PURE__ */ jsxs("body", {
      className: "antialiased",
      children: [children, /* @__PURE__ */ jsx(ScrollRestoration, {}), /* @__PURE__ */ jsx(Scripts, {})]
    })]
  });
}
const root = UNSAFE_withComponentProps(function App() {
  return /* @__PURE__ */ jsx(Outlet, {});
});
const route0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Layout,
  default: root
}, Symbol.toStringTag, { value: "Module" }));
const hero = { "title": "Zen", "titleHighlight": "Project", "subtitle": "10x Engineering for the Solo Founder", "ctaPrimary": "Get Started", "ctaSecondary": "Documentation" };
const features = [{ "title": "React Router 7", "description": "Latest React Router with file-based routing, loaders, and actions.", "icon": "Zap" }, { "title": "Turborepo", "description": "Monorepo with shared packages, optimized builds, and remote caching.", "icon": "Layers" }, { "title": "Convex Backend", "description": "Real-time database with TypeScript-first APIs and zero config.", "icon": "Database" }, { "title": "Clerk Auth", "description": "Complete authentication with social login, MFA, and user management.", "icon": "Shield" }, { "title": "Tailwind CSS 4", "description": "Utility-first CSS with new Oxide engine for 10x faster builds.", "icon": "Palette" }, { "title": "One-Click Deploy", "description": "Deploy to Coolify with a single command. Infrastructure as code.", "icon": "Rocket" }];
const testimonials = [{ "quote": "This template saved me weeks of setup time. Everything just works.", "author": "Solo Founder", "role": "Indie Hacker" }];
const cta = { "title": "Ready to Build?", "description": "Clone the template and start shipping in minutes.", "buttonText": "Use This Template" };
const homepageContent = {
  hero,
  features,
  testimonials,
  cta
};
const siteName = "Zen Template";
const siteDescription = "High-speed React Router 7 starter kit for modern web applications";
const socialLinks = { "twitter": "https://twitter.com/cabyz", "github": "https://github.com/cabyz/zen-test", "linkedin": "" };
const analytics = { "posthogKey": "", "gaId": "" };
const settingsContent = {
  siteName,
  siteDescription,
  socialLinks,
  analytics
};
function TrackedButton({
  children,
  trackName,
  trackProps,
  onClick,
  ...props
}) {
  const handleClick = (e) => {
    if (typeof window !== "undefined" && window.posthog) {
      window.posthog.capture(trackName, {
        ...trackProps || {},
        text: typeof children === "string" ? children : void 0,
        component: "TrackedButton"
      });
    }
    onClick == null ? void 0 : onClick(e);
  };
  return /* @__PURE__ */ jsx("button", { onClick: handleClick, ...props, children });
}
const meta = () => {
  return [{
    title: `${settingsContent.siteName} | High Speed Engineering`
  }, {
    name: "description",
    content: settingsContent.siteDescription
  }, {
    property: "og:title",
    content: `${settingsContent.siteName} | High Speed Engineering`
  }, {
    property: "og:description",
    content: settingsContent.siteDescription
  }, {
    name: "twitter:card",
    content: "summary_large_image"
  }];
};
const loader = async () => {
  return {
    homepage: homepageContent,
    settings: settingsContent
  };
};
function Icon({
  name,
  className
}) {
  const IconComponent = LucideIcons[name];
  if (!IconComponent) return null;
  return /* @__PURE__ */ jsx(IconComponent, {
    className
  });
}
const _index = UNSAFE_withComponentProps(function Index() {
  const {
    homepage
  } = useLoaderData();
  return /* @__PURE__ */ jsxs("div", {
    className: "min-h-screen bg-[#FBFBFD]",
    children: [/* @__PURE__ */ jsx("section", {
      className: "flex min-h-[80vh] items-center justify-center px-4",
      children: /* @__PURE__ */ jsxs(motion.div, {
        initial: {
          opacity: 0,
          y: 20
        },
        animate: {
          opacity: 1,
          y: 0
        },
        transition: {
          duration: 0.8,
          ease: "easeOut"
        },
        className: "glass-panel p-12 rounded-[16px] text-center max-w-2xl",
        children: [/* @__PURE__ */ jsxs("h1", {
          className: "text-5xl font-bold tracking-tight text-[#1D1D1F]",
          children: [homepage.hero.title, " ", /* @__PURE__ */ jsx("span", {
            className: "text-[#0071E3]",
            children: homepage.hero.titleHighlight
          }), " ", "Template"]
        }), /* @__PURE__ */ jsx("p", {
          className: "mt-4 text-xl text-[#86868B]",
          children: homepage.hero.subtitle
        }), /* @__PURE__ */ jsxs("div", {
          className: "mt-8 flex justify-center gap-4",
          children: [/* @__PURE__ */ jsx(TrackedButton, {
            trackName: "hero_cta_primary_clicked",
            trackProps: {
              location: "hero"
            },
            className: "px-6 py-3 bg-[#0071E3] text-white rounded-full font-medium hover:bg-[#0077ED] transition-colors shadow-lg shadow-blue-500/20",
            children: homepage.hero.ctaPrimary
          }), /* @__PURE__ */ jsx(TrackedButton, {
            trackName: "hero_cta_secondary_clicked",
            trackProps: {
              location: "hero"
            },
            className: "px-6 py-3 bg-white border border-[#00000012] text-[#1D1D1F] rounded-full font-medium hover:bg-[#F5F5F7] transition-colors",
            children: homepage.hero.ctaSecondary
          })]
        })]
      })
    }), /* @__PURE__ */ jsx("section", {
      className: "py-20 px-4",
      children: /* @__PURE__ */ jsxs("div", {
        className: "max-w-6xl mx-auto",
        children: [/* @__PURE__ */ jsx("h2", {
          className: "text-3xl font-bold text-center text-[#1D1D1F] mb-12",
          children: "Everything You Need"
        }), /* @__PURE__ */ jsx("div", {
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
          children: homepage.features.map((feature, index) => /* @__PURE__ */ jsxs(motion.div, {
            initial: {
              opacity: 0,
              y: 20
            },
            animate: {
              opacity: 1,
              y: 0
            },
            transition: {
              duration: 0.5,
              delay: index * 0.1
            },
            className: "p-6 bg-white rounded-2xl border border-[#00000008] hover:shadow-lg transition-shadow",
            children: [/* @__PURE__ */ jsx("div", {
              className: "w-12 h-12 bg-[#0071E3]/10 rounded-xl flex items-center justify-center mb-4",
              children: /* @__PURE__ */ jsx(Icon, {
                name: feature.icon,
                className: "w-6 h-6 text-[#0071E3]"
              })
            }), /* @__PURE__ */ jsx("h3", {
              className: "text-lg font-semibold text-[#1D1D1F]",
              children: feature.title
            }), /* @__PURE__ */ jsx("p", {
              className: "mt-2 text-[#86868B]",
              children: feature.description
            })]
          }, feature.title))
        })]
      })
    }), /* @__PURE__ */ jsx("section", {
      className: "py-20 px-4 bg-[#1D1D1F]",
      children: /* @__PURE__ */ jsxs("div", {
        className: "max-w-2xl mx-auto text-center",
        children: [/* @__PURE__ */ jsx("h2", {
          className: "text-3xl font-bold text-white mb-4",
          children: homepage.cta.title
        }), /* @__PURE__ */ jsx("p", {
          className: "text-[#86868B] mb-8",
          children: homepage.cta.description
        }), /* @__PURE__ */ jsx(motion.a, {
          href: "https://github.com/cabyz/zen-test",
          target: "_blank",
          rel: "noopener noreferrer",
          whileHover: {
            scale: 1.05
          },
          whileTap: {
            scale: 0.95
          },
          className: "inline-block px-8 py-4 bg-[#0071E3] text-white rounded-full font-medium hover:bg-[#0077ED] transition-colors",
          children: homepage.cta.buttonText
        })]
      })
    })]
  });
});
const route1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _index,
  loader,
  meta
}, Symbol.toStringTag, { value: "Module" }));
const serverManifest = { "entry": { "module": "/assets/entry.client-BAzW7uD2.js", "imports": ["/assets/chunk-JMJ3UQ3L-C60fadfj.js"], "css": [] }, "routes": { "root": { "id": "root", "parentId": void 0, "path": "", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/root-CFUIn8UJ.js", "imports": ["/assets/chunk-JMJ3UQ3L-C60fadfj.js"], "css": ["/assets/root-BHdXGywB.css"], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/_index": { "id": "routes/_index", "parentId": "root", "path": void 0, "index": true, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/_index-DZ73zLLl.js", "imports": ["/assets/chunk-JMJ3UQ3L-C60fadfj.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 } }, "url": "/assets/manifest-af82cbe8.js", "version": "af82cbe8", "sri": void 0 };
const assetsBuildDirectory = "build/client";
const basename = "/";
const future = { "unstable_optimizeDeps": false, "unstable_subResourceIntegrity": false, "v8_middleware": false, "v8_splitRouteModules": false, "v8_viteEnvironmentApi": false };
const ssr = true;
const isSpaMode = false;
const prerender = ["/"];
const routeDiscovery = { "mode": "lazy", "manifestPath": "/__manifest" };
const publicPath = "/";
const entry = { module: entryServer };
const routes = {
  "root": {
    id: "root",
    parentId: void 0,
    path: "",
    index: void 0,
    caseSensitive: void 0,
    module: route0
  },
  "routes/_index": {
    id: "routes/_index",
    parentId: "root",
    path: void 0,
    index: true,
    caseSensitive: void 0,
    module: route1
  }
};
export {
  serverManifest as assets,
  assetsBuildDirectory,
  basename,
  entry,
  future,
  isSpaMode,
  prerender,
  publicPath,
  routeDiscovery,
  routes,
  ssr
};
