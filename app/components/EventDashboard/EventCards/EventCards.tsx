import type { Event } from "../../../../lib/types";
import EventCard from "../EventCard/EventCard";
import styles from "./EventCards.module.css";
type Props = {
  events: Event[];
  onEdit: (event: Event) => void;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
};

export default function EventCards({
  events,
  onEdit,
  onDelete,
  onToggleFavorite,
}: Props) {
  return (
    <div className={styles.grid}>
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          onEdit={() => onEdit(event)}
          onDelete={() => onDelete(event.id)}
          onToggleFavorite={() => onToggleFavorite(event.id)}
        />
      ))}
    </div>
  );
}

