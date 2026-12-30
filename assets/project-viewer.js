(() => {
  "use strict";
  const root = document.querySelector(".content");
  if (!root || !root.querySelector(".robot-projects")) return;
  const isChinese = () => document.documentElement.lang === "zh-CN";
  function labelCovers() {
    for (const link of root.querySelectorAll(".rp-photo")) {
      const image = link.querySelector("img");
      image.alt = isChinese() ? link.dataset.captionZh : link.dataset.caption;
      link.setAttribute("aria-label", (isChinese() ? "放大图片 · " : "Enlarge image · ") + image.alt);
    }
  }
  labelCovers();
  new MutationObserver(labelCovers).observe(document.documentElement, {attributes: true, attributeFilter: ["lang"]});
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;

  const create = (tag, cls, text) => {
    const element = document.createElement(tag);
    if (cls) element.className = cls;
    if (text) element.textContent = text;
    return element;
  };
  const dialog = create("dialog", "rp-dialog");
  const bar = create("div", "rp-bar");
  const title = create("h3");
  const close = create("button", "rp-close", "×");
  const stage = create("div", "rp-stage");
  const caption = create("p", "rp-caption");
  title.id = "rp-media-title";
  caption.id = "rp-media-caption";
  dialog.setAttribute("aria-labelledby", title.id);
  dialog.setAttribute("aria-describedby", caption.id);
  close.type = "button";
  bar.append(title, close);
  dialog.append(bar, stage, caption);
  document.body.append(dialog);
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => {
    if (e.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (dialog.open) return;
    const movie = stage.querySelector("video");
    if (movie) {
      movie.pause();
      movie.removeAttribute("src");
      movie.load();
    }
    stage.replaceChildren();
  });

  function addMarks(movie, marks) {
    const jump = create("div", "rp-jump");
    for (const item of marks.split("~")) {
      const [at, name] = item.split("|");
      const seconds = Number(at);
      if (!name || !Number.isFinite(seconds) || seconds < 0) continue;
      const button = create("button");
      button.type = "button";
      const time = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
      button.append(create("time", "", time), name);
      button.addEventListener("click", () => {
        movie.currentTime = seconds;
        movie.play().catch(() => {});
      });
      jump.append(button);
    }
    if (jump.childElementCount) stage.append(jump);
  }

  for (const a of root.querySelectorAll(".rp-row a[data-caption]")) a.setAttribute("aria-haspopup", "dialog");
  root.addEventListener("click", e => {
    const link = e.target.closest(".rp-row a[data-caption]");
    if (!link || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const zh = isChinese();
    const lang = zh ? "zh-CN" : "en";
    const robot = link.closest(".rp-row").querySelector('.rp-text > div[lang="' + lang + '"] .rp-tech strong');
    const cover = link.classList.contains("rp-photo");
    const label = cover ? (zh ? "项目实拍" : "Project photos") : link.querySelector('[lang="' + lang + '"]').textContent.trim();
    const video = link.pathname.endsWith(".mp4") || link.href.startsWith("data:video/");
    const description = zh ? link.dataset.captionZh : link.dataset.caption;
    dialog.lang = lang;
    title.textContent = robot.textContent + " · " + label;
    close.setAttribute("aria-label", zh ? "关闭" : "Close");
    const direct = create("a", "", video ? (zh ? "打开视频" : "Open video") : (zh ? "查看大图" : "Full size"));
    direct.href = link.href;
    direct.target = "_blank";
    direct.rel = "noopener";
    caption.replaceChildren(description + " ", direct);
    const media = create(video ? "video" : "img");
    if (video) {
      media.controls = true;
      media.muted = true;
      media.playsInline = true;
      media.setAttribute("aria-label", title.textContent);
    } else {
      media.alt = description;
    }
    media.addEventListener("error", () => {
      if (!dialog.open || !stage.contains(media)) return;
      const msg = zh ? "无法预览，请使用下方链接打开原文件。" : "Preview unavailable. Open the original file using the link below.";
      stage.replaceChildren(create("p", "rp-error", msg));
    }, {once: true});
    media.src = link.href;
    stage.replaceChildren(media);
    const marks = zh ? link.dataset.marksZh : link.dataset.marks;
    if (video && marks) addMarks(media, marks);
    dialog.showModal();
    e.preventDefault();
    dialog.scrollTop = 0;
    if (video) media.play().catch(() => {});
  });
})();
