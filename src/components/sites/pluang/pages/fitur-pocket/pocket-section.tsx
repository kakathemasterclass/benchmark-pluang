import styles from "./pocket.module.css";

export function PocketSection() {
  return (
    <div className={styles.videoSection}>
      <div className={styles.videoContainer}>
        <iframe width="100%" height="100%" src="https://www.youtube.com/embed/3TLydw-DA1c?si=FZuECWn3M4aYze4h" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
      </div>
    </div>
  );
}
