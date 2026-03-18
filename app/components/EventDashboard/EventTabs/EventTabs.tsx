import styles from "./EventTabs.module.css";

type EventTabsProps = {
  activeTab: "all" | "favorites";
  onChange: (tab: "all" | "favorites") => void;
};

export default function EventTabs({ activeTab, onChange }: EventTabsProps) {
  return (
    <div className={styles.tabs}>
      <button
        className={`${styles.tab} ${
          activeTab === "all" ? styles.active : ""
        }`}
        onClick={() => onChange("all")}
      >
        Все мероприятия
      </button>
      <button
        className={`${styles.tab} ${
          activeTab === "favorites" ? styles.active : ""
        }`}
        onClick={() => onChange("favorites")}
      >
        Избранные
      </button>
    </div>
  );
}

