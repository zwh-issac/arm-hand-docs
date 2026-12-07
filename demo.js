"use strict";

const demo = document.getElementById("current-demo");
const status = document.getElementById("demo-status");
const chapters = [...document.querySelectorAll("[data-demo-time]")];

if (demo) {
  document.getElementById("demo-speed").addEventListener("change", (event) => {
    demo.playbackRate = Number(event.target.value);
  });
  chapters.forEach((button) => button.addEventListener("click", () => {
    const seek = () => {
      demo.currentTime = Math.min(Number(button.dataset.demoTime) + 0.05, demo.duration - 0.01);
      status.textContent = `已定位：${button.querySelector("span").textContent}。可点击播放键继续。`;
    };
    if (demo.readyState >= 1) seek();
    else {
      demo.addEventListener("loadedmetadata", seek, { once: true });
      demo.load();
    }
  }));
  demo.addEventListener("timeupdate", () => {
    let active;
    chapters.forEach((button) => {
      if (Number(button.dataset.demoTime) <= demo.currentTime) active = button;
      button.removeAttribute("aria-current");
    });
    active?.setAttribute("aria-current", "step");
  });
  demo.addEventListener("error", () => {
    status.textContent = "视频加载失败，请使用上方下载链接打开 MP4。";
  });
}
