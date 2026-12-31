"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { formatRupiah, GOLD_SELL_PRICE } from "./gold-prices";
import styles from "./gold-graph.module.css";
import buttonStyles from "../../shared/styles/custom-button.module.css";

const MAX_TOTAL = 1e9;

/** Total for an amount in grams. Typing fills in the last two digits, as in the source: "1234" is 12.34 g. */
export function GoldCalculator() {
  const [amount, setAmount] = useState("1.00");
  const grams = Number(amount);

  function onType(value: string) {
    const digits = value.replace(/\D/g, "");
    const typed = digits ? Number(digits) / 100 : 1;
    const most = Math.floor((MAX_TOTAL / GOLD_SELL_PRICE) * 100) / 100;
    setAmount(Math.min(typed, most).toFixed(2));
  }

  return (
    <div className={styles.calculatorFields}>
      <div className={styles.fieldsRow}>
        <div className={styles.fieldWrapper}>
          <div className={styles.iconWrapperDesktop}>
            <PageImage className={styles.mathIcon} file="mathTimes.webp" width={20} height={20} alt="" />
          </div>
          <div className={styles.textField}>
            <label className={styles.textFieldLabel} htmlFor="gold-amount">Jumlah</label>
            <input id="gold-amount" className={styles.textFieldInput} type="text" inputMode="numeric" value={amount} onChange={(event) => onType(event.target.value)} />
          </div>
        </div>
        <div className={styles.iconWrapperMobile}>
          <PageImage className={styles.mathIcon} file="mathTimes.webp" width={20} height={20} alt="" />
        </div>
        <div className={styles.fieldWrapper}>
          <div className={cn(styles.iconWrapperDesktop, styles.equalIconBg)}>
            <PageImage className={styles.mathIcon} file="mathEqual.webp" width={20} height={20} alt="" />
          </div>
          <div className={styles.textField}>
            <label className={styles.textFieldLabel} htmlFor="gold-price">Harga per Gram</label>
            <input id="gold-price" className={cn(styles.textFieldInput, styles.disabled)} type="text" disabled value={formatRupiah(GOLD_SELL_PRICE)} />
          </div>
        </div>
        <div className={styles.iconWrapperMobile}>
          <PageImage className={styles.mathIcon} file="mathEqual.webp" width={20} height={20} alt="" />
        </div>
        <div className={styles.fieldWrapper}>
          <div className={styles.textField}>
            <label className={styles.textFieldLabel} htmlFor="gold-total">Total Harga</label>
            <input id="gold-total" className={cn(styles.textFieldInput, styles.disabled)} type="text" disabled value={formatRupiah(Math.ceil(grams * GOLD_SELL_PRICE))} />
          </div>
        </div>
      </div>
      <div className={styles.goldBuyButton}>
        <PageLink href="/asset/gold">
          <button className={buttonStyles.button} type="button">Beli</button>
        </PageLink>
      </div>
    </div>
  );
}
