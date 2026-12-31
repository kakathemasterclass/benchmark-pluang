"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import styles from "./site-footer.module.css";

type Status = "idle" | "invalid" | "valid";

const MESSAGES: Record<Status, string> = {
  idle: "",
  invalid: "Masukkan alamat email yang valid",
  valid: "Salinan lokal ini tidak mengirim atau menyimpan email.",
};

/** The source posts to Pluang's own service. This copy validates the address and sends nothing. */
export function NewsletterForm() {
  const [status, setStatus] = useState<Status>("idle");

  return (
    <form
      className={styles.newsletter}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setStatus(event.currentTarget.checkValidity() ? "valid" : "invalid");
      }}
    >
      <h3>Dapatkan newsletter dari kami</h3>
      <div className={cn(styles.form, status === "invalid" && styles.invalid)}>
        <input
          type="email"
          name="email"
          required
          placeholder="Alamat email kamu"
          aria-label="Alamat email kamu"
          aria-invalid={status === "invalid"}
          aria-describedby="newsletter-message"
          onChange={() => setStatus("idle")}
        />
        <button type="submit">Berlangganan</button>
      </div>
      <p id="newsletter-message" role="status" className={cn(styles.message, status === "invalid" && styles.error)}>
        {MESSAGES[status]}
      </p>
    </form>
  );
}
