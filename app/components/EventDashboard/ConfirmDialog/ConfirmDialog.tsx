import styles from "./ConfirmDialog.module.css";

type Props = {
  isOpen: boolean;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmDialog({
  isOpen,
  message,
  onConfirm,
  onCancel,
}: Props) {
  if (!isOpen) return null;

  return (
    <div className={styles.backdrop}>
      <div className={styles.dialog}>
        <p className={styles.message}>{message}</p>
        <div className={styles.actions}>
          <button className={styles.cancel} onClick={onCancel}>
            Отмена
          </button>
          <button className={styles.confirm} onClick={onConfirm}>
            Удалить
          </button>
        </div>
      </div>
    </div>
  );
}

