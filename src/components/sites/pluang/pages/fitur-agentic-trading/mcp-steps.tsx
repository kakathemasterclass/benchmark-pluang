"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useActiveStep } from "../../shared/use-active-step";
import styles from "./mcp-steps.module.css";

const MCP_URL = "https://mcp.pluang.com/mcp";

const TABS = [
  { id: "mcp-tab-claude", tab: "Claude" },
  { id: "mcp-tab-chatgpt", tab: "ChatGPT" },
  { id: "mcp-tab-cursor", tab: "Cursor" },
  { id: "mcp-tab-any", tab: "AI Lainnya" },
];

const PANELS = [
  {
    labelledby: "mcp-tab-claude",
    stepDesc: "Di Claude, buka Settings lalu pilih Connectors. Tambahkan custom connector, beri nama Pluang, lalu tempel URL-nya.",
  },
  {
    labelledby: "mcp-tab-chatgpt",
    stepDesc: "Di ChatGPT, buka Settings, Connectors, Advanced, lalu aktifkan Developer mode. Tambahkan connector, beri nama Pluang, lalu tempel URL-nya.",
  },
  {
    labelledby: "mcp-tab-cursor",
    stepDesc: "Di Cursor, buka Settings lalu pilih Tools & MCP. Tambahkan MCP server baru, beri nama Pluang, lalu tempel URL-nya.",
  },
  {
    labelledby: "mcp-tab-any",
    stepDesc: "Buka pengaturan connector atau MCP. Tambahkan remote server, beri nama Pluang, lalu tempel URL-nya.",
  },
];

function CopyButton() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  return (
    <button className={styles.copyBtn} type="button" aria-live="polite" onClick={() => navigator.clipboard.writeText(MCP_URL).then(() => setCopied(true), () => {})}>
      {copied ? "Tersalin" : "Salin"}
    </button>
  );
}

export function McpSteps() {
  const [active, setActive] = useActiveStep(4);
  const panel = PANELS[active];
  return (
    <section className={styles.section} id="mcp-steps">
      <div className={styles.wrap}>
        <div className={styles.heading}>
          <div className={styles.title}>Hubungkan Pluang MCP dalam tiga langkah</div>
          <div className={styles.lede}>Pluang Agentic Trading dibangun di atas MCP, protokol standar yang memungkinkan AI terhubung ke layanan Pluang. Hubungkan AI yang sudah kamu pakai dengan akun Pluangmu, tanpa API key atau coding.</div>
        </div>
        <div className={styles.tabs} role="tablist">
          {TABS.map((item, index) => (
            <button key={index} className={cn(styles.tab, active === index && styles.tabActive)} onClick={() => setActive(index)} id={item.id} type="button" role="tab" aria-selected={active === index} aria-controls="mcp-step-2-panel">{item.tab}</button>
          ))}
        </div>
        <div className={styles.steps}>
          <div className={styles.step}>
            <div className={styles.stepNumber}>1</div>
            <div className={styles.stepTitle}>Salin URL MCP Pluang</div>
            <div className={styles.urlPill}>
              <span className={styles.urlText}>{MCP_URL}</span>
              <CopyButton />
            </div>
          </div>
          <div className={styles.step}>
            <div className={styles.stepNumber}>2</div>
            <div className={styles.stepTitle}>Tambah konektor kustom</div>
            <div className={styles.stepDesc} id="mcp-step-2-panel" role="tabpanel" aria-labelledby={panel.labelledby}>{panel.stepDesc}</div>
          </div>
          <div className={styles.step}>
            <div className={styles.stepNumber}>3</div>
            <div className={styles.stepTitle}>Login dengan akun Pluang</div>
            <div className={styles.stepDesc}>Setelah login, kamu bisa langsung menggunakan analisis. Trading akan tetap nonaktif hingga kamu menetapkan batasnya.</div>
          </div>
        </div>
        <div className={styles.note}>Kredensialmu diproses oleh Pluang, bukan penyedia AI.</div>
      </div>
    </section>
  );
}
