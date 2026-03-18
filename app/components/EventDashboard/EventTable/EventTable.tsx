import type { Event } from "../../../../../lib/types";
import styles from "./EventTable.module.css";

type Props = {
  events: Event[];
  onEdit: (event: Event) => void;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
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

export default function EventTable({
  events,
  onEdit,
  onDelete,
  onToggleFavorite,
}: Props) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Название</th>
            <th>Дата и время</th>
            <th>Категория</th>
            <th>Статус</th>
            <th>Избранное</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <tr key={event.id}>
              <td>{event.title}</td>
              <td>{formatDateTime(event.dateTime)}</td>
              <td>{formatCategory(event.category)}</td>
              <td className={styles.status}>{formatStatus(event.status)}</td>
              <td>
                <button
                  className={`${styles.favorite} ${
                    event.isFavorite ? styles.favoriteActive : ""
                  }`}
                  onClick={() => onToggleFavorite(event.id)}
                  aria-label="Toggle favorite"
                >
                  ★
                </button>
              </td>
              <td>
                <button
                  className={styles.actionButton}
                  onClick={() => onEdit(event)}
                >
                  Редактировать
                </button>
                <button
                  className={`${styles.actionButton} ${styles.delete}`}
                  onClick={() => onDelete(event.id)}
                >
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

