import { activities } from "@/features/discovery-lab/content/activities";
import s from "@/features/discovery-lab/lab.module.css";

/**
 * Server-rendered preview of the four Discovery Lab activities.
 * Each card links to the live station on this page; no lab state lives here.
 */
export default function DiscoveryLabPreview() {
  return (
    <nav aria-label="Discovery Lab activities" className={s.previewGrid}>
      {activities.map((activity) => (
        <a key={activity.id} href={`#${activity.id}`} data-path={activity.id} className={s.previewCard}>
          <span className={s.pathName}>{activity.id}</span>
          <span className={s.previewTitle}>{activity.title}</span>
          <span className={s.previewBody}>{activity.objective}</span>
          <span className={s.cardAction} aria-hidden="true">Try it ↓</span>
        </a>
      ))}
    </nav>
  );
}
