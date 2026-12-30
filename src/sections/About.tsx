import Window from "../components/Window/Window";
import profileImg from "../assets/nick-head-crop.webp";
import { useState } from "react";
// import { socials } from "./About";
import styles from "./About.module.css";

const funFacts: string[] = ["i got into programming through minecraft mods!", 
  "i drink at least 200mg of caffeine a day ToT", "both photos on this page were taken by me B)",
  "spider-man is my fav superhero  ^_^", "i'm learning how to make my own espresso drinks at home :p",
  "i was born in nyc!", "i used to be a content creator during quarentine :p", "i used to be a barista B)",
  "i have a cd & vinyl collection B)", "if you send me music recs, i will listen to it",
  "i really love late 90s/early 2000s design <3", "i did a study abroad in france!", "sign in using the guestbook below!",
  "this is the third portfolio site ive ever made O_O", "i still use emoiticons to this day ^_^", "i have two small dogs: roxie and taz"];

function randomIndex(exclude?: number) {
  if (funFacts.length < 2) return 0;
  let i;
  do {
    i = Math.floor(Math.random() * funFacts.length);
  } while (i === exclude); 
  return i;
}

export default function About() {
  const [index, setIndex] = useState(() => randomIndex());
  return (
    <div id="about" className={styles.layout}>
      <Window id="about-profile" title="profile.exe" className={styles.pane}>
        <div className={styles.profile}>
          <div className={styles.photoArea}>
              <div className={styles.frame}>
              <img src={profileImg} alt="Photo of Nick" className={styles.photo} />   
            </div>
            <button
                type="button"
                className={`field-border ${styles.bubble}`}
                onClick={() => setIndex((i) => randomIndex(i))}>
                <strong className={styles.label}>Did you know?</strong>
                <span aria-live="polite">{funFacts[index]}</span>
                <span className={styles.hint}>Click for another ▸</span>
            </button>
          </div>
          <p className={styles.name}>Nick Sheninger (he/they)</p>
          <p className={styles.name}>Software + Web Dev</p>
          <div className="field-border"></div>
        </div>
      </Window>

      <Window id="about-bio" title="about.txt" className={styles.pane}>
        <ul className={styles.aboutlist}>
          <li>Hi! I'm Nick, a student at Texas A&M University studying Computer Science, with a minor in Game Design/Development. I graduate May 2027!</li>
          <li>I specialize in software and web development, utilizing my knowledge of UI/UX experience from Game Design to create engaging and intuitive products.</li>
          <li>Outside of programming, I do photography and I am known to enjoy the occassional video game (especially minecraft). I also really enjoy listening to new music!</li>
          <li>I'm currently seeking full-time employment, and I'm always looking for extra projects to work on. If you have an opportunity for me, shoot me an email!</li>
        </ul>
      </Window>
    </div>
  );
}