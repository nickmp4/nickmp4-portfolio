import { gsap } from "./gsap";

const reduceMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function zoomOutline(from: DOMRect, to: DOMRect): Promise<void> {
  if (reduceMotion()) return Promise.resolve();

  const ghost = document.createElement("div");
  ghost.className = "zoom-outline";
  document.body.appendChild(ghost);

  return new Promise((resolve) => {
    gsap.fromTo(
      ghost,
      { left: from.left, top: from.top, width: from.width, height: from.height },
      {
        left: to.left,
        top: to.top,
        width: to.width,
        height: to.height,
        duration: 0.25,
        ease: "steps(6)",       
        onComplete: () => {
          ghost.remove();
          resolve();
        },
      }
    );
  });
}