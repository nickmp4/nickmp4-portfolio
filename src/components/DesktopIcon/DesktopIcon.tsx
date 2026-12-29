import styles from "./DesktopIcon.module.css";

interface DesktopIconProps {
  icon: string;
  label: string;
  onClick: () => void;
}

export default function DesktopIcon({ icon, label, onClick }: DesktopIconProps) {
  return (
    <button type="button" className={styles.icon} onClick={onClick}>
      <img src={icon} alt="" width={64} height={64} className={styles.image} />
      <span className={styles.label}>{label}</span>
    </button>
  );
}