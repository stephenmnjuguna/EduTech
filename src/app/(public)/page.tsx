import type { Metadata } from "next";
import Link from "next/link";
import { Apple, ArrowDown, ArrowDownRight, Asterisk, Footprints, Shapes, Workflow } from "lucide-react";
import ActivityExperiment from "@/features/discovery-lab/components/ActivityExperiment";
import PatternBoard from "@/features/discovery-lab/components/PatternBoard";
import { activities } from "@/features/discovery-lab/content/activities";
import s from "@/features/discovery-lab/lab.module.css";

export const metadata: Metadata = {
  title: "Discovery Lab | SomaSpark",
  description: "Play with patterns, try a number machine and explore how examples help a sorter. Four hands-on activities for learners and caregivers.",
};

const icons = { discover: Shapes, explore: Footprints, build: Workflow, create: Apple };

export default function HomePage() {
  return (
    <div className={s.home}>
      <a className={s.skip} href="#main">Skip to activities</a>
      <header className={s.header}>
        <div className={s.bar}>
          <Link href="/" className={s.brand} prefetch={false}><Asterisk aria-hidden="true" />SomaSpark</Link>
          <nav aria-label="Main navigation">
            <Link href="/courses" prefetch={false}>Course library</Link>
            <Link href="/teach" prefetch={false}>For teachers</Link>
            <Link className={s.signIn} href="/sign-in" prefetch={false}>Sign in</Link>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1} className={s.main}>
        <section className={s.hero} aria-labelledby="lab-title">
          <div>
            <h1 id="lab-title">Discovery <em>Lab</em></h1>
            <p>What comes next? Look for a pattern, give a machine instructions or teach a sorter what to look for.</p>
            <a className={s.button} href="#activities">Choose an activity <ArrowDown aria-hidden="true" size={18} /></a>
          </div>
          <div className={s.art}><PatternBoard /></div>
        </section>
        <section id="activities" aria-labelledby="activities-title" tabIndex={-1} className={s.directory}>
          <h2 id="activities-title">Pick your starting point</h2>
          <p>Follow your curiosity. Each activity is open to try without signing in.</p>
          <nav aria-label="Discovery pathways" className={s.paths}>
            {activities.map(activity => {
              const Icon = icons[activity.id];
              return (
                <a key={activity.id} href={`#${activity.id}`} data-path={activity.id}>
                  <span className={s.tile}><Icon aria-hidden="true" size={26} /></span>
                  <span><strong className={s.pathName}>{activity.id}</strong><span>{activity.title}</span></span>
                  <ArrowDownRight aria-hidden="true" size={19} />
                </a>
              );
            })}
          </nav>
        </section>
        {activities.map(activity => (
          <section key={activity.id} data-path={activity.id} id={activity.id} tabIndex={-1}
            aria-labelledby={`${activity.id}-title`} className={s.station}>
            <div className={s.brief}>
              <p className={s.kicker}>{activity.id}</p>
              <h2 id={`${activity.id}-title`}>{activity.title}</h2>
              <p>{activity.objective}</p>
              <p id={`${activity.id}-instruction`}>{activity.instruction}</p>
              {activity.id === "discover" && <p>For children under three, a caregiver can lead the paper-and-pointing game below, away from the screen.</p>}
              <details><summary>Try it away from the screen</summary><p>{activity.extension}</p></details>
            </div>
            <ActivityExperiment activity={activity} />
          </section>
        ))}
      </main>
      <footer className={s.footer}><span>SomaSpark Discovery Lab</span><a href="#activities">Back to activities ↑</a></footer>
    </div>
  );
}
