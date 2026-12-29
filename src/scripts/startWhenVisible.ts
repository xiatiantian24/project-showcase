// Videos marked data-start-when-visible show their poster until they're first scrolled into view.
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      // isIntersecting can be true for a sliver, so check how much is showing
      if (entry.intersectionRatio < 0.5) return;
      const video = entry.target as HTMLVideoElement;
      observer.unobserve(video);
      // Already paused by hand with the video's pause button
      if (video.dataset.userPaused !== undefined) return;
      // The attribute alone isn't always applied after a view transition
      video.muted = true;
      // If the browser blocks playback (e.g. low power mode), the poster stays
      video.play().catch(() => {});
    });
  },
  { threshold: 0.5 },
);

document.addEventListener("astro:page-load", () => {
  observer.disconnect();
  document
    .querySelectorAll<HTMLVideoElement>("video[data-start-when-visible]")
    .forEach((video) => observer.observe(video));
});
