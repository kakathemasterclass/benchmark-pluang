import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "./one-pluang-sparks.module.css";

export function OnePluangSparks() {
  return (
    <div>
      <div className={styles.heading}>{"Dari satu Pluang, "}<br />{" lahir jutaan jejak."}</div>
      <div className={styles.startTrading}>
        <PageLink href="https://pluang.onelink.me/jTjO/0h4np49i" target="_blank">
          <button className={styles.btnTrading} type="button">Mulai Trading</button>
        </PageLink>
      </div>
      <div className={styles.impactGraphic}>
        <PageImage file="impact-graphic.webp" width={1446} height={400} alt="Dari satu Pluang, <br/> lahir jutaan jejak." />
      </div>
    </div>
  );
}
