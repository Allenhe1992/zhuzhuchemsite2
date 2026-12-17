import { useEffect } from "react";

const REVEAL = [
  ".sectionHead",
  ".grid > .card",
  ".stat",
  ".twoCol > *",
  ".faqList details",
  ".ctaInner > *",
  ".footGrid > *",
  ".stripItem",
].join(",");

function countUp(el) {
  const text = el.dataset.value || el.textContent;
  const m = text.match(/^(\d+)(.*)$/);
  if (!m) return;
  el.dataset.value = text;
  const target = Number(m[1]);
  const suffix = m[2];
  const start = performance.now();
  const duration = 1200;

  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

export default function useMotion() {
  useEffect(() => {
    const root = document.querySelector(".zc");
    if (!root) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const header = root.querySelector(".top");

    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      root.style.setProperty("--scroll", ratio.toFixed(4));
      if (header) header.classList.toggle("scrolled", window.scrollY > 10);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    function onMove(e) {
      const card = e.target.closest ? e.target.closest(".card") : null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }
    root.addEventListener("pointermove", onMove);

    let io = null;
    if (!reduce && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            el.classList.add("in");
            if (el.classList.contains("stat")) {
              const num = el.querySelector("strong");
              if (num) countUp(num);
            }
            io.unobserve(el);
            // 动画结束后移除类名，恢复卡片原有的悬停效果
            setTimeout(() => el.classList.remove("reveal", "in"), 1400);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );

      root.querySelectorAll(REVEAL).forEach((el) => {
        if (el.classList.contains("in")) return;
        const index = Array.prototype.indexOf.call(el.parentNode.children, el);
        el.style.setProperty("--d", `${Math.min(index, 6) * 80}ms`);
        el.classList.add("reveal");
        io.observe(el);
      });
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      root.removeEventListener("pointermove", onMove);
      if (io) io.disconnect();
    };
  }, []);
}