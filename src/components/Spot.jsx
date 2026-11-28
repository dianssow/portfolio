import { useEffect, useRef } from "react";

const IDLE_DELAY = 200; // ms sans mouvement avant que la lumière disparaisse

export default function Spot() {
  const ref = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const el = ref.current;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, shown = false, idle = 0;

    const hide = () => {
      shown = false;
      el.style.opacity = 0;
    };

    const loop = () => {
      x += (tx - x) * 0.16;
      y += (ty - y) * 0.16;
      el.style.setProperty("--sx", x + "px");
      el.style.setProperty("--sy", y + "px");
      raf =
        Math.abs(tx - x) > 0.4 || Math.abs(ty - y) > 0.4
          ? requestAnimationFrame(loop)
          : 0;
    };

    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;

      if (!shown) {
        x = tx;
        y = ty;
        shown = true;
        el.style.opacity = 1;
      }
      if (!raf) raf = requestAnimationFrame(loop);

      // relance le minuteur à chaque mouvement
      clearTimeout(idle);
      idle = setTimeout(hide, IDLE_DELAY);
    };

    window.addEventListener("mousemove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", hide);

    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", hide);
      cancelAnimationFrame(raf);
      clearTimeout(idle);
    };
  }, []);

  return <div className="spot" ref={ref} aria-hidden="true" />;
}