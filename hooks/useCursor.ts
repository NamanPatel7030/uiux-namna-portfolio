"use client";

import { useEffect } from "react";

/**
 * Wires up the custom cursor and the trailing ring. Listens for
 * mousemove on the window and toggles a "hover" class when the
 * pointer enters interactive elements.
 *
 * The cursor DOM is rendered by <Cursor/>; this hook only attaches
 * the global listeners. Kept separate so the JSX stays declarative.
 */
export function useCursor() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(max-width: 768px)").matches) return;

    const cursor = document.getElementById("cursor");
    const ring = document.getElementById("cursor-ring");
    if (!cursor || !ring) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.left = `${mx}px`;
      cursor.style.top = `${my}px`;
    };

    const animate = () => {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      raf = requestAnimationFrame(animate);
    };

    const enterInteractive = () => {
      cursor.classList.add("hover");
      ring.style.opacity = "0";
    };
    const leaveInteractive = () => {
      cursor.classList.remove("hover");
      ring.style.opacity = "0.5";
    };

    const interactives = document.querySelectorAll<HTMLElement>(
      'a, button, [role="button"], .work'
    );
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", enterInteractive);
      el.addEventListener("mouseleave", leaveInteractive);
    });

    window.addEventListener("mousemove", onMove);
    animate();

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", enterInteractive);
        el.removeEventListener("mouseleave", leaveInteractive);
      });
    };
  }, []);
}