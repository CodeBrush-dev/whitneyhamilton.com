// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.whitneyhamilton.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.whitneyhamilton.com/","title_tag":"Whitney Hamilton Actor & Modern Art | Whitney Hamilton","meta_description":"Whitney Hamilton, Modern Art & Film. Creative expression across acting, painting, writing, filmmaking and more in NYC creative arts."},{"page_url":"https://www.whitneyhamilton.com/actor","title_tag":"Whitney Hamilton Actor Resume | Whitney Hamilton","meta_description":"Whitney Hamilton Actor SAG-AFTRA. Explore her actor resume, IMDb, reel and creative expression in NYC theatre and film."},{"page_url":"https://www.whitneyhamilton.com/voice-over","title_tag":"Voice Over Services & Demo | Whitney Hamilton","meta_description":"Professional voice over services by Whitney Hamilton. Listen to her voice over demo for Bank of America, Maxwell House, REEBOK and more."},{"page_url":"https://www.whitneyhamilton.com/painter","title_tag":"Modern Art & Creative Arts NYC | Whitney Hamilton","meta_description":"Explore modern art paintings, artist bio and art CV by Whitney Hamilton. Creative arts NYC works from the 1980s to today."},{"page_url":"https://www.whitneyhamilton.com/2010-2021","title_tag":"Modern Art 2010–2026 Gallery | Whitney Hamilton","meta_description":"View Whitney Hamilton’s modern art from 2010–2026. Explore evolving creative expression and contemporary artworks."},{"page_url":"https://www.whitneyhamilton.com/2000-2009","title_tag":"Modern Art 2000–2009 Series | Whitney Hamilton","meta_description":"Explore Whitney Hamilton’s 2000–2009 modern art series, created as production design for the feature film A Rogue in Londinium."},{"page_url":"https://www.whitneyhamilton.com/1990-s","title_tag":"Modern Art 1990s Collection | Whitney Hamilton","meta_description":"Discover Whitney Hamilton’s 1990s modern art collection. Early paintings and creative expression spanning a pivotal decade."},{"page_url":"https://www.whitneyhamilton.com/sideshow-banners","title_tag":"Modern Art Sideshow Banners | Whitney Hamilton","meta_description":"Explore Whitney Hamilton’s sideshow banners, large-scale modern art originally created for the film A Rogue in Londinium."},{"page_url":"https://www.whitneyhamilton.com/earth-temples","title_tag":"Modern Art Earth Temples | Whitney Hamilton","meta_description":"Whitney Hamilton’s Earth Temples series: environmental modern art installations using organic materials in harmony with nature."}],"keywords":["Whitney Hamilton Actor","Voice Over Services","Modern Art","Creative Arts NYC","Screenplays Writer","Art Bio","Filmmaker NYC","Creative Expression","Actor Resume","Voice Over Demo"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://www.whitneyhamilton.com/#profile",
  "url": "https://www.whitneyhamilton.com/",
  "name": "Whitney Hamilton | Modern Art & Film",
  "description": "Official website of Whitney Hamilton, a multidisciplinary creative working as an actor, voice over artist, painter, writer, and filmmaker.",
  "image": "https://static.wixstatic.com/media/93bf39_acd3b4cb683d465a8d25a80ce08ce24b~mv2.jpeg/v1/fill/w_934,h_871,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Whit%20in%20mirror.jpeg",
  "datePublished": "2021-01-01",
  "dateModified": "2021-12-31",
  "inLanguage": "en",
  "about": {
    "@type": "Person",
    "@id": "https://www.whitneyhamilton.com/#person",
    "name": "Whitney Hamilton",
    "description": "Whitney Hamilton is a multidisciplinary artist whose work spans acting, voice over, painting, writing for stage and screen, and filmmaking.",
    "url": "https://www.whitneyhamilton.com/",
    "jobTitle": [
      "Actor",
      "Voice Over Artist",
      "Painter",
      "Writer",
      "Filmmaker"
    ],
    "image": "https://static.wixstatic.com/media/93bf39_acd3b4cb683d465a8d25a80ce08ce24b~mv2.jpeg/v1/fill/w_934,h_871,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Whit%20in%20mirror.jpeg",
    "sameAs": [
      "https://www.imdb.com/",
      "https://www.linkedin.com/",
      "https://www.instagram.com/",
      "https://vimeo.com/"
    ]
  },
  "publisher": {
    "@type": "Person",
    "@id": "https://www.whitneyhamilton.com/#person"
  },
  "potentialAction": {
    "@type": "ContactAction",
    "target": "https://www.whitneyhamilton.com/contact",
    "name": "Contact Whitney Hamilton"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
