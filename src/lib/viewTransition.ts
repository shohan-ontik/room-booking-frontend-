/** Runs a theme change as a circle that grows from `origin`, where supported. */
export function withThemeTransition(
  update: () => void,
  origin?: { x: number; y: number },
): void {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  root.classList.add("vt-theme");

  if (!("startViewTransition" in document) || reducedMotion) {
    update();
    requestAnimationFrame(() =>
      requestAnimationFrame(() => root.classList.remove("vt-theme")),
    );
    return;
  }

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? window.innerHeight;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  const transition = document.startViewTransition(update);
  transition.ready
    .then(() =>
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 650,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      ),
    )
    .catch(() => {});
  transition.finished.finally(() => root.classList.remove("vt-theme"));
}
