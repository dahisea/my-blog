(() => {
  "use strict";

  const root = document.documentElement;
  const body = document.body;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  /* ---------- Color theme ---------- */
  const THEME_KEY = "aurora-theme";
  const themeButtons = $$("[data-theme-toggle]");
  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    themeButtons.forEach((button) => button.setAttribute("aria-pressed", String(theme === "dark")));
  };
  applyTheme(root.dataset.theme === "dark" ? "dark" : "light");
  themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (error) {
        /* Storage can be disabled by privacy settings; the toggle still works. */
      }
    });
  });

  /* ---------- Header & mobile navigation ---------- */
  const header = $("#site-header");
  const navToggle = $("[data-nav-toggle]");
  const setNav = (open) => {
    body.classList.toggle("nav-open", open);
    if (navToggle) navToggle.setAttribute("aria-expanded", String(open));
  };
  if (navToggle) {
    navToggle.addEventListener("click", () => setNav(!body.classList.contains("nav-open")));
  }
  $$(".site-nav a").forEach((link) => link.addEventListener("click", () => setNav(false)));
  document.addEventListener("click", (event) => {
    if (
      body.classList.contains("nav-open") &&
      header &&
      !header.contains(event.target)
    ) {
      setNav(false);
    }
  });
  const backToTop = $("[data-back-to-top]");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  }
  const syncHeader = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
    if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 520);
  };
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  /* ---------- Covers: retry random APIs, fall back to generated art ---------- */
  const recoverCover = (img) => {
    if (!img.isConnected || img.dataset.coverSettled === "true") return;
    const retries = Number(img.dataset.coverRetry || 0);
    const attempts = Number(img.dataset.coverAttempts || 0);
    if (attempts < retries) {
      img.dataset.coverAttempts = String(attempts + 1);
      try {
        const next = new URL(img.src, window.location.href);
        next.searchParams.set("t", Math.random().toString(36).slice(2, 12).padEnd(10, "0"));
        img.src = next.href;
        return;
      } catch (error) {
        /* Fall through to the built-in cover. */
      }
    }
    img.dataset.coverSettled = "true";
    const fallback = img.parentElement && img.parentElement.querySelector("[data-cover-fallback]");
    if (fallback) fallback.hidden = false;
    img.remove();
  };
  $$("img[data-cover-image]").forEach((img) => {
    img.addEventListener("error", () => recoverCover(img));
    if (img.complete && img.naturalWidth === 0 && img.currentSrc) recoverCover(img);
  });

  /* ---------- Client-side search (index.json) ---------- */
  const modal = $("[data-search-modal]");
  if (modal) {
    const input = $("[data-search-input]", modal);
    const results = $("[data-search-results]", modal);
    const hintText = results ? results.textContent.trim() : "";
    const indexURL = modal.dataset.searchIndex || "/index.json";
    let posts = null;
    let loadError = false;
    let lastFocus = null;

    const el = (tag, className, text) => {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (text !== undefined) node.textContent = text;
      return node;
    };

    const showMessage = (text) => {
      if (!results) return;
      results.replaceChildren(el("p", "search-hint", text));
    };

    const render = () => {
      if (!results || !input) return;
      if (loadError) {
        showMessage("搜索索引暂时无法读取。");
        return;
      }
      if (!posts) return;
      const raw = input.value.trim().toLowerCase();
      if (!raw) {
        showMessage(hintText);
        return;
      }
      const terms = raw.split(/\s+/).filter(Boolean);
      const matches = posts
        .filter((post) => {
          const haystack = [post.title, post.summary, (post.tags || []).join(" "), post.date || ""]
            .join(" ")
            .toLowerCase();
          return terms.every((term) => haystack.includes(term));
        })
        .slice(0, 24);

      if (!matches.length) {
        showMessage("没有找到相符的内容，试试更短的关键词。");
        return;
      }

      const fragment = document.createDocumentFragment();
      matches.forEach((post) => {
        const link = el("a", "search-result");
        link.href = post.url;
        link.appendChild(el("span", "search-result-title", post.title));
        const meta = el("span", "search-result-meta");
        if (post.date) meta.appendChild(el("span", "", post.date));
        (post.tags || []).forEach((tag) => meta.appendChild(el("span", "", "#" + tag)));
        link.appendChild(meta);
        if (post.summary) link.appendChild(el("p", "search-result-summary", post.summary));
        fragment.appendChild(link);
      });
      results.replaceChildren(fragment);
    };

    const loadIndex = () => {
      if (posts !== null) return;
      fetch(indexURL, { credentials: "same-origin" })
        .then((response) => {
          if (!response.ok) throw new Error("HTTP " + response.status);
          return response.json();
        })
        .then((data) => {
          posts = Array.isArray(data) ? data : [];
          render();
        })
        .catch(() => {
          loadError = true;
          render();
        });
    };

    const openSearch = () => {
      lastFocus = document.activeElement;
      modal.hidden = false;
      body.classList.add("search-open");
      setNav(false);
      loadIndex();
      window.setTimeout(() => input && input.focus(), 30);
    };

    const closeSearch = () => {
      if (modal.hidden) return;
      modal.hidden = true;
      body.classList.remove("search-open");
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    };

    $$("[data-search-open]").forEach((button) => button.addEventListener("click", openSearch));
    $$("[data-search-close]", modal).forEach((button) => button.addEventListener("click", closeSearch));
    if (input) {
      input.addEventListener("input", render);
      input.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown") {
          const first = $("a.search-result", results);
          if (first) {
            event.preventDefault();
            first.focus();
          }
        }
      });
    }
    if (results) {
      results.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        const links = $$("a.search-result", results);
        const current = links.indexOf(document.activeElement);
        if (current === -1) return;
        event.preventDefault();
        const next = event.key === "ArrowDown" ? current + 1 : current - 1;
        if (next < 0) input.focus();
        else if (links[next]) links[next].focus();
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (!modal.hidden) closeSearch();
        setNav(false);
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (modal.hidden) openSearch();
        else closeSearch();
      }
    });
  }

  /* ---------- Code block toolbar & copy ---------- */
  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {
        /* Fall through to the legacy path. */
      }
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    area.remove();
    return ok;
  };

  $$(".prose .highlight, .prose > pre").forEach((node) => {
    if (node.closest(".is-enhanced")) return;
    let block = node;
    // Fenced blocks without a language are emitted by Hugo as a bare <pre>.
    // Wrap those in the same shell so every code block gets the toolbar.
    if (node.tagName === "PRE") {
      block = el("div", "highlight");
      node.parentNode.insertBefore(block, node);
      block.appendChild(node);
    }
    if (block.classList.contains("is-enhanced")) return;
    const code = $("code", block);
    if (!code) return;
    const className = typeof code.className === "string" ? code.className : "";
    const match = className.match(/language-([\w+#-]+)/);
    const language = (code.dataset.lang || (match && match[1]) || "text").replace(/^language-/, "");
    const head = el("div", "code-head");
    const dots = el("span", "code-dots");
    dots.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 3; i += 1) dots.appendChild(el("span", "code-dot"));
    head.appendChild(dots);
    head.appendChild(el("span", "code-lang", language.toUpperCase()));
    const button = el("button", "code-copy", "COPY");
    button.type = "button";
    button.setAttribute("aria-label", "复制代码");
    let timer = null;
    button.addEventListener("click", async () => {
      const ok = await copyText(code.innerText);
      button.textContent = ok ? "COPIED" : "FAILED";
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        button.textContent = "COPY";
      }, 1600);
    });
    head.appendChild(button);
    block.insertBefore(head, block.firstChild);
    block.classList.add("is-enhanced");
  });

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /* ---------- Table of contents: highlight the section being read ---------- */
  const tocLinks = $$(".toc-content a");
  if (tocLinks.length && "IntersectionObserver" in window) {
    const byId = new Map();
    tocLinks.forEach((link) => {
      const id = decodeURIComponent((link.getAttribute("href") || "").replace(/^#/, ""));
      if (!id) return;
      const links = byId.get(id) || [];
      links.push(link);
      byId.set(id, links);
    });
    const headings = $$(".article-body h2[id], .article-body h3[id], .article-body h4[id]").filter((heading) =>
      byId.has(heading.id)
    );
    if (headings.length) {
      let activeId = "";
      const setActive = (id) => {
        if (id === activeId) return;
        activeId = id;
        tocLinks.forEach((link) => link.classList.remove("is-active"));
        const active = byId.get(id) || [];
        active.forEach((link) => link.classList.add("is-active"));
      };
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (visible.length) setActive(visible[0].target.id);
        },
        { rootMargin: "-96px 0px -68% 0px", threshold: 0 }
      );
      headings.forEach((heading) => observer.observe(heading));
    }
  }
})();
