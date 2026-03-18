import type { EventFilters as FiltersType } from "../../../../lib/types";
import styles from "./EventFilters.module.css";

type ViewMode = "cards" | "table";

type Props = {
  filters: FiltersType;
  viewMode: ViewMode;
  onChangeFilters: (changes: Partial<FiltersType>) => void;
  onChangeViewMode: (mode: ViewMode) => void;
};

export default function EventFilters({
  filters,
  viewMode,
  onChangeFilters,
  onChangeViewMode,
}: Props) {
  return (
    <div className={styles.filtersRow}>
      <div className={styles.group}>
        <label className={styles.label}>Категория</label>
        <select
          className={styles.select}
          value={filters.category}
          onChange={(e) =>
            onChangeFilters({ category: e.target.value as FiltersType["category"] })
          }
        >
          <option value="all">Все</option>
          <option value="conference">Конференция</option>
          <option value="webinar">Вебинар</option>
          <option value="meeting">Встреча</option>
          <option value="concert">Концерт</option>
        </select>
      </div>

      <div className={styles.group}>
        <label className={styles.label}>Статус</label>
        <select
          className={styles.select}
          value={filters.status}
          onChange={(e) =>
            onChangeFilters({ status: e.target.value as FiltersType["status"] })
          }
        >
          <option value="all">Все</option>
          <option value="planned">Запланировано</option>
          <option value="completed">Завершено</option>
          <option value="cancelled">Отменено</option>
        </select>
      </div>

      <div className={styles.group}>
        <label className={styles.label}>Сортировать по</label>
        <select
          className={styles.select}
          value={filters.sortField}
          onChange={(e) =>
            onChangeFilters({ sortField: e.target.value as FiltersType["sortField"] })
          }
        >
          <option value="dateTime">Дате</option>
          <option value="title">Названию</option>
        </select>
      </div>

      <div className={styles.group}>
        <label className={styles.label}>Порядок</label>
        <select
          className={styles.select}
          value={filters.sortOrder}
          onChange={(e) =>
            onChangeFilters({ sortOrder: e.target.value as FiltersType["sortOrder"] })
          }
        >
          <option value="asc">По возрастанию</option>
          <option value="desc">По убыванию</option>
        </select>
      </div>

      <div className={styles.viewToggle}>
        <button
          className={`${styles.viewButton} ${
            viewMode === "cards" ? styles.viewActive : ""
          }`}
          onClick={() => onChangeViewMode("cards")}
        >
          Карточки
        </button>
        <button
          className={`${styles.viewButton} ${
            viewMode === "table" ? styles.viewActive : ""
          }`}
          onClick={() => onChangeViewMode("table")}
        >
          Таблица
        </button>
      </div>
    </div>
  );
}

