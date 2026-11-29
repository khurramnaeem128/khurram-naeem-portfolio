import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

export default function Counter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const m = String(value).match(/^(\d+)(.*)$/);

  useEffect(() => {
    if (!inView || !m) return;
    const c = animate(0, Number(m[1]), {
      duration: 1.2,
      onUpdate: (v) => {
        ref.current.textContent = Math.round(v) + m[2];
      },
    });
    return () => c.stop();
  }, [inView]);

  return <span ref={ref}>{m ? "0" + m[2] : value}</span>;
}