/* Watch pages: jump to a time (?t=seconds or the time links) and count plays in analytics. */
(() => {
  "use strict";
  const video = document.querySelector(".watch video");
  if (!video) return;

  function seek(seconds, play) {
    const go = () => {
      video.currentTime = seconds;
      if (play) video.play().catch(() => {});
    };
    if (video.readyState >= 1) go();
    else video.addEventListener("loadedmetadata", go, { once: true });
  }

  const start = Number(new URLSearchParams(location.search).get("t"));
  if (start > 0) seek(start, false);

  document.querySelectorAll("[data-t]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const seconds = Number(link.dataset.t);
      seek(seconds, true);
      video.scrollIntoView({ behavior: "smooth", block: "center" });
      history.replaceState(null, "", `?t=${seconds}`);
    });
  });

  const send = (name, props) => {
    if (window.posthog && typeof window.posthog.capture === "function") {
      window.posthog.capture(name, Object.assign({ video: video.dataset.video }, props));
    }
  };
  video.addEventListener("play", () => send("video_played", { position: Math.round(video.currentTime) }), { once: true });
  video.addEventListener("ended", () => send("video_completed", {}), { once: true });
})();
