(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const root = document.documentElement;
  const langButton = $("#language");
  const header = $(".navbar");
  const toggle = $("#toggle");
  const menu = $("#menu");
  const links = [...menu.querySelectorAll("a")];
  const cn = () => root.lang === "zh-CN";
  const setLanguage = zh => {
    root.lang = zh ? "zh-CN" : "en";
    toggle.setAttribute("aria-label", zh ? "菜单" : "Menu");
    $("#close").setAttribute("aria-label", zh ? "关闭" : "Close");
    $(".dismiss").setAttribute("aria-label", zh ? "关闭" : "Close");
    menu.setAttribute("aria-label", zh ? "站点导航" : "Navigation");
    langButton.setAttribute("aria-label", zh ? "Switch to English" : "切换到中文");
    try { localStorage.setItem("qb-locale", root.lang); } catch {}
  };
  const urlLang = new URL(location.href).searchParams.get("lang");
  let locale = "en";
  try { locale = localStorage.getItem("qb-locale") || "en"; } catch {}
  setLanguage(urlLang ? /^zh/i.test(urlLang) : locale === "zh-CN");
  function toggleMenu(show) {
    header.classList.toggle("open", show);
    toggle.setAttribute("aria-expanded", String(show));
  }
  function sync() {
    let current = "#home";
    for (const a of links) {
      if ($(a.hash).getBoundingClientRect().top <= 102) current = a.hash;
    }
    if (scrollY + innerHeight + 3 >= document.documentElement.scrollHeight) current = links[links.length - 1].hash;
    for (const a of links) {
      if (a.hash === current) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    }
  }
  langButton.addEventListener("click", () => {
    const spot = menu.querySelector("a[aria-current]");
    const anchor = spot && $(spot.hash);
    const oldY = anchor?.getBoundingClientRect().top;
    setLanguage(!cn());
    if (urlLang && location.protocol.startsWith("http")) {
      const u = new URL(location.href); u.searchParams.set("lang", cn() ? "zh" : "en"); history.replaceState(null,"",u);
    }
    if (anchor && anchor.id !== "home") window.scrollBy({top: anchor.getBoundingClientRect().top - oldY, behavior: "instant"});
    toggleMenu(false);
    sync();
  });
  toggle.addEventListener("click", () => toggleMenu(!header.classList.contains("open")));
  document.addEventListener("click", e => {
    if (e.target.closest("a") || !header.contains(e.target)) toggleMenu(false);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && header.classList.contains("open")) { toggleMenu(false); toggle.focus(); }
  });
  window.addEventListener("scroll",sync,{passive:true});
  window.addEventListener("resize",sync);
  window.addEventListener("load",sync);
  sync();
  const summary = $("#summary");
  document.querySelectorAll("button.abstract").forEach(btn => btn.addEventListener("click", () => {
    const text = document.getElementById("summary-" + btn.dataset.key);
    $(".summary-body").replaceChildren(text.content.cloneNode(true));
    summary.showModal();
  }));
  $(".dismiss").onclick = () => summary.close();
  summary.addEventListener("click", event => {
    if (event.target !== summary) return;
    const b = summary.getBoundingClientRect();
    if (event.clientX<b.left || event.clientX>b.right || event.clientY<b.top || event.clientY>b.bottom) summary.close();
  });
  const modal = $("#bib");
  const entry = $("#bib-entry");
  const message = $("#feedback");
  document.querySelectorAll(".citation").forEach(btn => btn.addEventListener("click", () => {
    const text = document.getElementById(btn.dataset.key).content.textContent.trim().replace(/\{ /g,"{").replace(/ \}/g,"}");
    entry.textContent = text;
    $("#download").href = "data:text/plain;charset=utf-8," + encodeURIComponent(text + "\n");
    $("#download").download = btn.dataset.key + ".bib";
    message.textContent = "";
    modal.showModal();
  }));
  $("#close").onclick = () => modal.close();
  modal.addEventListener("click", e => {
    const b = modal.getBoundingClientRect();
    if (e.target===modal && (e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom)) modal.close();
  });
  $("#copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(entry.textContent);
      message.textContent = cn() ? "已复制" : "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(entry);
      const sel = window.getSelection();
      sel.removeAllRanges(); sel.addRange(range);
      message.textContent = cn() ? "按 Ctrl+C 或 ⌘C 复制" : "Press Ctrl+C or ⌘C";
    }
  };
})();
