import styles from "./Header.module.css";

type HeaderProps = {
  title: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  onAddEvent: () => void;
  onExportJson: () => void;
};

export default function Header({
  title,
  searchValue,
  onSearchChange,
  onAddEvent,
  onExportJson,
}: HeaderProps) {
  return (
    <header className={styles.header}>
      <div>
        <h1 className={styles.title}>{title}</h1>
      </div>
      <div className={styles.actions}>
        <input
          className={styles.search}
          type="text"
          placeholder="Поиск мероприятия"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <button className={styles.exportButton} onClick={onExportJson}>
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            height="18"
            width="18"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M6 20a2 2 0 0 1-2-2v-3h2v3h12v-3h2v3a2 2 0 0 1-2 2H6z" />
            <path d="M12 3a1 1 0 0 1 1 1v8.59l2.3-2.3 1.4 1.42L12 16.42 7.3 11.7l1.4-1.42 2.3 2.3V4a1 1 0 0 1 1-1z" />
          </svg>
          <span>Экспорт JSON</span>
        </button>
        <button className={styles.addButton} onClick={onAddEvent}>
          <span>+ Добавить мероприятие</span>
        </button>
      </div>
    </header>
  );
}

