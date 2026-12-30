import Desktop from "../components/Desktop/Desktop";
import Window from "../components/Window/Window";
import landingBg from "../assets/landing.png";
import styles from "./Landing.module.css";
import { socials } from "./About";
import DesktopIcon from "../components/DesktopIcon/DesktopIcon";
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
        <Window
          id="landing-window"
          title="nick.mp4 - Media Player"
          headingLevel="p"
          className={styles.window}
        >
          <h1 id="landing-title" ref={hookRef} className={styles.hook}>Hi, I'm Nick.mp4</h1>
          <p className={styles.name}>Nick Sheninger · Software Engineer</p>
          <p className={styles.tagline}>
            Creating software and web apps since 2023.
          </p>
          <p className={styles.aside}>(and enjoyer of old design)</p>

          <div className={styles.actions}>
            <a href="#projects" className={`button-link ${styles.cta} ${styles.primary}`}>
              View Projects
            </a>
            <a
              href="/resume.pdf"
              className={`button-link ${styles.cta}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume.pdf
            </a>
          </div>
        </Window>

        <div className={styles.desktopRow}>
          <div className={styles.icons}>
            {socials.map(
              (link) =>
                link.icon &&
                link.label !== "Resume" && (
                  <DesktopIcon
                    key={link.label}
                    icon={link.icon}
                    label={link.label}
                    href={link.href}
                    external={link.external}
                  />
                )
            )}
          </div>
          <a href="#experience" className={styles.scrollHint}>▼ Scroll</a>
        </div>
      </div>
    </Desktop>
  );

}