import styles from "./Notification.module.css";

type Props = {
  type: "success" | "error";
  message: string;
  onClose: () => void;
};

export default function Notification({ type, message, onClose }: Props) {
  return (
    <div className={`${styles.toast} ${styles[type]}`}>
      <span>{message}</span>
      <button className={styles.close} onClick={onClose}>
        ×
      </button>
    </div>
  );
}

