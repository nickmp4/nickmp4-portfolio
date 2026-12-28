import Desktop from "../components/Desktop/Desktop";
import landingBg from "../assets/landing.png";
import styles from "./Landing.module.css";
import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";

const hook = "Hi, I'm Nick.mp4";

export default function Landing() {
    const hookRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const play = () =>
        gsap.to(hookRef.current, {
          duration: 1.2,
          scrambleText: { text: hook, chars: "01#@$%&", speed: 0.5 },
        });

      if (document.documentElement.dataset.booted) {
        play();
      } else {
        window.addEventListener("boot:done", play, { once: true });
        return () => window.removeEventListener("boot:done", play);
      }
    });
  });
    return (
        <Desktop id="home" image={landingBg} labelledBy="landing-title" fullHeight priority>
      <div className={styles.landing}>
        <h1 id="landing-title" ref={hookRef} className={styles.hook} aria-label={hook}>
          {hook}
        </h1>
                <p className={styles.tagline}>
                    software engineer and web developer leaving the world better than i found it through technology (and enjoyer of old design)
                </p>
                <div className={styles.actions}>
                    <a href="#projects" className={`button-link ${styles.cta}`}>View Projects</a>
                    <a href="../public/Resume.pdf" className={`button-link ${styles.cta}`} target="_blank" 
                    rel="noopener noreferrer">Resume</a>
                </div>
            </div>
        </Desktop>
    );
}