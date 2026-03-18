import { useState } from "react";
import type { Event } from "../../../../../lib/types";
import styles from "./EventForm.module.css";

type Props = {
  initialEvent: Event | null;
  onSave: (event: Event) => void;
  onCancel: () => void;
};

type ValidationErrors = {
  title?: string;
  dateTime?: string;
};

export default function EventForm({ initialEvent, onSave, onCancel }: Props) {
  const [title, setTitle] = useState(initialEvent?.title ?? "");
  const [description, setDescription] = useState(
    initialEvent?.description ?? ""
  );

  const initialDate = initialEvent
    ? new Date(initialEvent.dateTime)
    : null;
  const [date, setDate] = useState(
    initialDate ? initialDate.toISOString().slice(0, 10) : ""
  );
  const [time, setTime] = useState(
    initialDate
      ? `${String(initialDate.getHours()).padStart(2, "0")}:${String(
          initialDate.getMinutes()
        ).padStart(2, "0")}`
      : ""
  );

  const [category, setCategory] = useState(initialEvent?.category ?? "conference");
  const [status, setStatus] = useState(initialEvent?.status ?? "planned");
  const [isFavorite, setIsFavorite] = useState(initialEvent?.isFavorite ?? false);
  const [imageSrc, setImageSrc] = useState(initialEvent?.imageSrc ?? "");
  const [errors, setErrors] = useState<ValidationErrors>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors: ValidationErrors = {};

    if (!title.trim()) {
      nextErrors.title = "Название обязательно";
    }

    if (!date || !time) {
      nextErrors.dateTime = "Укажите дату и время";
    } else {
      const combined = new Date(`${date}T${time}`);
      if (combined.getTime() < Date.now()) {
        nextErrors.dateTime = "Дата и время не могут быть в прошлом";
      }
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const dateTimeIso = new Date(`${date}T${time}`).toISOString();

    const event: Event = {
      id: initialEvent?.id ?? crypto.randomUUID(),
      title: title.trim(),
      description: description.trim() || undefined,
      dateTime: dateTimeIso,
      category,
      status,
      isFavorite,
      imageSrc: imageSrc.trim() || undefined,
    };

    onSave(event);
  };

  return (
    <div className={styles.backdrop}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h2 className={styles.title}>
          {initialEvent ? "Редактировать мероприятие" : "Добавить мероприятие"}
        </h2>

        <div className={styles.field}>
          <label>Название *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {errors.title && (
            <span className={styles.error}>{errors.title}</span>
          )}
        </div>

        <div className={styles.field}>
          <label>Описание</label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label>Дата *</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label>Время *</label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
        </div>
        {errors.dateTime && (
          <span className={styles.error}>{errors.dateTime}</span>
        )}

        <div className={styles.row}>
          <div className={styles.field}>
            <label>Категория</label>
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as Event["category"])
              }
            >
              <option value="conference">Конференция</option>
              <option value="webinar">Вебинар</option>
              <option value="meeting">Встреча</option>
              <option value="concert">Концерт</option>
            </select>
          </div>
          <div className={styles.field}>
            <label>Статус</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as Event["status"])}
            >
              <option value="planned">Запланировано</option>
              <option value="completed">Завершено</option>
              <option value="cancelled">Отменено</option>
            </select>
          </div>
        </div>

        <div className={styles.checkboxRow}>
          <label>
            <input
              type="checkbox"
              checked={isFavorite}
              onChange={(e) => setIsFavorite(e.target.checked)}
            />{" "}
            Отметить как избранное
          </label>
        </div>

        <div className={styles.field}>
          <label>Путь к изображению (например, /justin.jpg)</label>
          <input
            type="text"
            value={imageSrc}
            onChange={(e) => setImageSrc(e.target.value)}
            placeholder="/concert.jpg"
          />
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancel}
            onClick={onCancel}
          >
            Отмена
          </button>
          <button type="submit" className={styles.submit}>
            Сохранить
          </button>
        </div>
      </form>
    </div>
  );
}

