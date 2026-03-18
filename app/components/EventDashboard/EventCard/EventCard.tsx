import type { Event } from "../../../../lib/types";
import styles from "./EventCard.module.css";

type Props = {
  event: Event;
  onEdit: () => void;
  onDelete: () => void;
  onToggleFavorite: () => void;
};

function formatDateTime(dateTime: string) {
  const date = new Date(dateTime);
  return date.toLocaleString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getImageSrc(event: Event) {
  if (event.imageSrc && event.imageSrc.trim()) {
    return event.imageSrc;
  }

  const title = event.title.toLowerCase();

  if (title.includes("концерт")) {
    return "/justin.jpg";
  }

  if (title.includes("конференция")) {
    return "/conference.jpg";
  }

  if (title.includes("фестиваль")) {
    return "/festival.jpg";
  }

  if (title.includes("react") || title.includes("курс") || title.includes("хакатон")) {
    return "/react.jpg";
  }

  if (event.category === "concert") {
    return "/concert.jpg";
  }

  if (event.category === "conference") {
    return "/study2.jpg";
  }

  if (event.category === "webinar") {
    return "/study.jpg";
  }

  return "/concert.jpg";
}

function formatCategory(category: Event["category"]) {
  switch (category) {
    case "conference":
      return "конференция";
    case "webinar":
      return "вебинар";
    case "meeting":
      return "встреча";
    case "concert":
      return "концерт";
    default:
      return category;
  }
}

function formatStatus(status: Event["status"]) {
  switch (status) {
    case "planned":
      return "запланировано";
    case "completed":
      return "завершено";
    case "cancelled":
      return "отменено";
    default:
      return status;
  }
}

export default function EventCard({
  event,
  onEdit,
  onDelete,
  onToggleFavorite,
}: Props) {
  const imageSrc = getImageSrc(event);

  return (
    <div className={styles.card}>
      <img
        src={imageSrc}
        alt={event.title}
        className={styles.imagePlaceholder}
      />
      <div className={styles.content}>
        <div className={styles.headerRow}>
          <h3 className={styles.title}>{event.title}</h3>
          <button
            className={`${styles.favorite} ${
              event.isFavorite ? styles.favoriteActive : ""
            }`}
            onClick={onToggleFavorite}
            aria-label="Toggle favorite"
          >
            ★
          </button>
        </div>
        {event.description && (
          <p className={styles.description}>{event.description}</p>
        )}
        <div className={styles.meta}>
          <span className={styles.chip}>{formatDateTime(event.dateTime)}</span>
          <span className={styles.chip}>{formatCategory(event.category)}</span>
          <span className={styles.status}>{formatStatus(event.status)}</span>
        </div>
        <div className={styles.actions}>
          <button className={styles.editButton} onClick={onEdit}>
            Редактировать
          </button>
          <button className={styles.deleteButton} onClick={onDelete}>
            Удалить
          </button>
        </div>
      </div>
    </div>
  );
}

