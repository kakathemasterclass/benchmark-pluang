import { cn } from "@/lib/utils";
import styles from "./why-idr-yield.module.css";

const CARDS = [
  {
    d: "M4 22.6667L12 14.6667L17.3333 20.0001L26.6667 10.6667M22.6667 10.6667H28V16.0001",
    title: "Biarkan uangmu bekerja",
    description: "Saat IDR Savings kamu tidak digunakan, reward akan terus terkumpul setiap hari dan dibayarkan setiap tanggal 10.",
  },
  {
    d: "M9.33268 14.6667V9.33341C9.33268 7.5653 10.0351 5.86961 11.2853 4.61937C12.5355 3.36913 14.2312 2.66675 15.9993 2.66675C17.7675 2.66675 19.4632 3.36913 20.7134 4.61937C21.9636 5.86961 22.666 7.5653 22.666 9.33341M6.66602 14.6667H25.3327V28.0001H6.66602V14.6667Z",
    title: "Tanpa lock-in atau minimum top up",
    description: "Dapatkan income pasif dari saldo IDR Savings. Kamu tetap bisa tarik atau gunakan saldo untuk investasi kapan saja.",
  },
  {
    d: "M12.0007 16L14.6673 18.6667L20.0007 13.3333M16.0007 4L26.6673 9.33333V16C26.6673 22.6667 22.0007 27.3333 16.0007 28C10.0007 27.3333 5.33398 22.6667 5.33398 16V9.33333L16.0007 4Z",
    title: "Aman dan berlisensi",
    description: "Reward IDR didukung oleh PT Pluang Emas Sejahtera, yang berizin dan diawasi oleh Badan Pengawas Perdagangan Berjangka Komoditi (Bappebti).",
  },
];

export function WhyIdrYield() {
  return (
    <section className={styles.section}>
      <div className={cn("body-container", styles.grid)}>
        {CARDS.map((item, index) => (
          <div key={index} className={styles.card}>
            <span className={styles.icon}>
              <svg style={{ display: "block" }} width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden={true}>
                <path d={item.d} stroke="currentColor" strokeWidth="2.13333" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div className={styles.title}>{item.title}</div>
            <div className={styles.description}>{item.description}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
