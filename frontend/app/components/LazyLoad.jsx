"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./lazyLoad.module.css";

export default function LazyLoad({ children, rootMargin = "0px 0px -10% 0px", threshold = 0.12, delay = 0, stagger = 0 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) { return; }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {

            if (stagger) {

              const direct = node.children || [];
              if (direct.length === 1 && direct[0].children && direct[0].children.length > 0) {
                const inner = direct[0].children;
                for (let i = 0; i < inner.length; i++) {
                  try { inner[i].style.setProperty("--ld", `${delay + i * stagger}ms`); } catch {}
                }
              } else {
                for (let i = 0; i < direct.length; i++) {
                  try { direct[i].style.setProperty("--ld", `${delay + i * stagger}ms`); } catch {}
                }
              }
            }

            try { node.style.setProperty("--ld", `${delay}ms`); } catch {}

            setInView(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin, threshold },
    );

    obs.observe(node);
    return () => obs.disconnect();
  }, [rootMargin, threshold, delay, stagger]);

  const style = { ["--ld"]: `${delay}ms` };

  return (
    <div ref={ref} style={style} className={`${styles.lazy} ${inView ? styles.in : ""}`}>
      {children}
    </div>
  );
}
