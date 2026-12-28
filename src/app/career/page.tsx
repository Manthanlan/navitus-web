import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { site } from "@/content/site";
import styles from "./career.module.css";

export const metadata: Metadata = { title: "Career" };

export default function CareerPage() {
  return (
    <>
      <div className={styles.intro}>
        <Reveal y={14} duration={0.44}>
          <svg aria-hidden="true" viewBox="0 0 76 24" fill="currentColor">
            <path d="M5 18 26 6 49 18 71 6" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="5" cy="18" r="4" />
            <circle cx="26" cy="6" r="5" />
            <circle cx="49" cy="18" r="4" />
            <circle cx="71" cy="6" r="5" />
          </svg>
        </Reveal>
        <Reveal y={14} duration={0.44} delay={0.06}>
          <h1>Career</h1>
        </Reveal>
        <Reveal y={14} duration={0.44} delay={0.12}>
          <p>Invites people to join a team working on sustainable specialty chemical solutions.</p>
        </Reveal>
      </div>

      <div className={styles.wrap}>
        <div className={styles.columns}>
          <section>
            <Reveal y={12} duration={0.4} delay={0.14}>
              <h2>
                <svg aria-hidden="true" viewBox="0 0 48 48">
                  <path d="M16 5H32M19 5V19L6 39Q4 43 9 43H39Q44 43 42 39L29 19V5" />
                  <path d="M14 29Q20 26 24 29T34 29" />
                  <circle cx="21" cy="35" r="2" />
                  <circle cx="27" cy="24" r="1.5" />
                </svg>
                Why join
              </h2>
            </Reveal>
            <ul>
              <li>Innovation and impact in chemical engineering</li>
              <li>Collaborative, inclusive culture</li>
              <li>Training, learning and career growth</li>
            </ul>
          </section>
          <section>
            <Reveal y={12} duration={0.4} delay={0.21}>
              <h2>
                <svg aria-hidden="true" viewBox="0 0 48 48">
                  <path d="M33 33L44 44M38 21A17 17 0 1 1 4 21A17 17 0 1 1 38 21Z" />
                  <path d="M12 31Q21 20 30 31" />
                  <circle cx="21" cy="17" r="5" />
                </svg>
                Looking for
              </h2>
            </Reveal>
            <ul>
              <li>Chemical Engineers: B.Tech or M.Tech</li>
              <li>Mechanical Engineers: B.Tech or M.Tech</li>
              <li>Chemistry candidates: BSc or MSc</li>
            </ul>
          </section>
        </div>

        <section className={styles.apply}>
          <svg aria-hidden="true" viewBox="0 0 48 48">
            <rect x="3" y="9" width="42" height="30" rx="6" />
            <path d="M7 14L24 27 41 14" />
          </svg>
          <div>
            <h2>How to apply</h2>
            <p>
              Email an application to <a href={site.emailHref}>{site.email}</a>. There is no online form.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
