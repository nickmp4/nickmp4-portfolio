import { useRef, useState,type ReactNode } from "react";
import { flushSync } from "react-dom";
import { zoomOutline } from "../../lib/zoomOutline";
import { gsap, useGSAP } from "../../lib/gsap";
import styles from "./Window.module.css";

interface WindowProperties {
    id: string;
    title: string;
    children: ReactNode;
    headingLevel?: "h2" | "h3" | "p";
    className?: string;
}

export default function Window({id, title, children, headingLevel = "h2", className = ""}: WindowProperties) {
    const ref = useRef<HTMLElement>(null);
    const titleBarRef = useRef<HTMLDivElement>(null);
    const bodyRef = useRef<HTMLDivElement>(null);
    const animating = useRef(false);
    const [minimized, setMinimized] = useState(false);  
    const Heading = headingLevel;
    const headingId = `${id}-title`;
    const bodyId = `${id}-body`;

    useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ref.current,
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          ease: "steps(8)",          
          duration: 0.45,
          clearProps: "clipPath",    
          scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
        }
      );
    });
  }, { scope: ref });

  async function minimize() {
    const win = ref.current, bar = titleBarRef.current;
    if (!win || !bar) return;

    const from = win.getBoundingClientRect();
    flushSync(() => setMinimized(true));     
    const to = bar.getBoundingClientRect();   
    await zoomOutline(from, to);
  }

  async function restore() {
    const win = ref.current, bar = titleBarRef.current, body = bodyRef.current;
    if (!win || !bar || !body) return;

    const from = bar.getBoundingClientRect();
    flushSync(() => setMinimized(false));
    const to = win.getBoundingClientRect();   
    body.style.visibility = "hidden";        
    await zoomOutline(from, to);
    body.style.visibility = "";
  }

  async function toggle() {
    if (animating.current) return;           
    animating.current = true;
    await (minimized ? restore() : minimize());
    animating.current = false;
  }

    return (
        <section
      ref={ref}
      id={id}
      className={`window ${styles.window} ${className}`}
      aria-labelledby={headingId}
      data-minimized={minimized || undefined}
    >
      <div ref={titleBarRef} className="title-bar" onDoubleClick={toggle}>
        <Heading id={headingId} className={`title-bar-text ${styles.title}`}>
          {title}
        </Heading>
        <div className="title-bar-controls">
          <button
            aria-label="Minimize"
            aria-controls={bodyId}
            onClick={toggle}
          />
          {/* <button aria-label="Maximize" />
          <button aria-label="Close" /> */}
        </div>
      </div>
      <div ref={bodyRef} id={bodyId} className={`window-body ${styles.body}`} hidden={minimized}>
        {children}
      </div>
    </section>
    );
}