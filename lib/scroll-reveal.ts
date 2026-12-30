const revealThreshold = 0.2;
const revealSelector = "section";

export function observeScrollReveal(root: HTMLElement): () => void {
  const sections = Array.from(root.querySelectorAll<HTMLElement>(revealSelector));
  if (sections.length === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < revealThreshold) continue;
        entry.target.classList.add("scroll-revealed");
        observer.unobserve(entry.target);
      }
    },
    { threshold: revealThreshold },
  );

  for (const section of sections) {
    const bounds = section.getBoundingClientRect();
    const alreadyVisible = bounds.top < window.innerHeight && bounds.bottom > 0;
    if (!alreadyVisible) {
      section.classList.add("scroll-reveal");
      observer.observe(section);
    }
  }

  return () => {
    observer.disconnect();
    for (const section of sections) {
      section.classList.remove("scroll-reveal", "scroll-revealed");
    }
  };
}
