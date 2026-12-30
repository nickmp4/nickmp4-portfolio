import styles from "./DesktopIcon.module.css";

interface BaseProps {
  icon: string;
  label: string;
}

interface ButtonIconProps extends BaseProps {
  onClick: () => void;
  href?: never;
  external?: never;
}

interface LinkIconProps extends BaseProps {
  href: string;
  external?: boolean;
  onClick?: never;
}

type DesktopIconProps = ButtonIconProps | LinkIconProps;

export default function DesktopIcon(props: DesktopIconProps) {
  const content = (
    <>
      <img src={props.icon} alt="" width={64} height={64} className={styles.image} />
      <span className={styles.label}>{props.label}</span>
    </>
  );

  if (props.href !== undefined) {
    return (
      <a
        href={props.href}
        className={styles.icon}
        {...(props.external && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={styles.icon} onClick={props.onClick}>
      {content}
    </button>
  );
}