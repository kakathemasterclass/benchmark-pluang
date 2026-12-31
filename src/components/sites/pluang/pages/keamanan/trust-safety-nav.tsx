"use client";

import { cn } from "@/lib/utils";
import { useSectionNav } from "../../shared/use-section-nav";
import styles from "./trust-safety-nav.module.css";

const SECTIONS = [
  { id: "lisensi-dan-izin", label: "Lisensi dan Izin" },
  { id: "transaksi-dan-mitra-kustodian", label: "Transaksi dan Mitra Kustodian" },
  { id: "asuransi", label: "Asuransi" },
  { id: "perlindungan-data", label: "Perlindungan Data" },
];
const SECTION_IDS = SECTIONS.map((section) => section.id);

export function TrustSafetyNav() {
  const { active, goTo } = useSectionNav(SECTION_IDS);
  return (
    <div className={styles.safetyNav}>
      <div className={styles.container}>
        <ul className={styles.ulList}>
          {SECTIONS.map(({ id, label }) => (
            <li key={id} className={cn(id === active && styles.active)} onClick={() => goTo(id)}>
              <a
                className={cn(id === active && styles.activeLink)}
                href={`#${id}`}
                aria-current={id === active ? "true" : undefined}
                onClick={(event) => event.preventDefault()}
              >
                <div className={styles.navText}>{label}</div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
