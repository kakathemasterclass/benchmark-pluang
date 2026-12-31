import styles from "./agentic-faq.module.css";
import { FaqList, type FaqItem } from "../../shared/faq-list";

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apakah saya dapat menggunakannya hanya untuk analisis?",
    answer: <><b>Ya.</b>{" Setelah terhubung, asisten dapat menganalisis portofoliomu, meriset aset menggunakan data real time, serta menjelaskan faktor yang memengaruhi performa portofoliomu. Fitur trading tetap tidak aktif hingga kamu menyelesaikan autentikasi trading. Kamu juga bisa menggunakan layanan ini hanya untuk analisis."}</>,
  },
  {
    question: "Asisten AI apa saja yang didukung?",
    answer: "Layanan ini mendukung asisten AI yang kompatibel dengan MCP, termasuk Claude, ChatGPT, Cursor, serta asisten kustom. Kamu hanya memerlukan URL Pluang yang akan dibagikan via email, dan satu kali login OAuth — tidak perlu API key.",
  },
  {
    question: "Apakah asisten dapat melakukan trading secara mandiri?",
    answer: <><b>Tidak.</b>{" Asisten dapat melakukan riset, memantau pasar, dan menyiapkan usulan order. Namun, order tidak akan dieksekusi tanpa konfirmasi kamu. Setiap usulan order juga diperiksa berdasarkan batas yang diterapkan di server Pluang."}</>,
  },
  {
    question: "Bagaimana jika AI melakukan kesalahan?",
    answer: "Jika AI salah memahami instruksimu, AI hanya dapat membuat usulan order yang dapat kamu tolak. AI tidak dapat mengeksekusi order secara otomatis. Batas tradingmu diterapkan secara independen di server Pluang, dan kamu dapat memutus koneksi asisten kapan saja. Pengaman ini membantu mengurangi risiko, tetapi tidak menghilangkan risiko kerugian pasar.",
  },
  {
    question: "Bagaimana data saya ditangani oleh penyedia AI?",
    answer: "Untuk menyediakan fitur agentic, Pluang dapat membagikan data yang diperlukan untuk memproses permintaanmu kepada penyedia AI yang kamu pilih. Sebelum koneksi diaktifkan, kami akan menampilkan penyedia AI dan kategori data yang dapat dibagikan, lalu meminta persetujuanmu. Kamu dapat memutus koneksi kapan saja untuk menghentikan Pluang mengirimkan data baru kepada penyedia tersebut.",
  },
  {
    question: "Berapa biayanya?",
    answer: "Agentic Trading tersedia tanpa biaya tambahan bagi pengguna Pluang. Biaya trading standar tetap berlaku untuk setiap order yang dieksekusi. Kamu juga memerlukan akun pada asisten AI yang dipilih.",
  },
];

export function AgenticFaq() {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <div className={styles.title}>Yang sering ditanyakan</div>
        <div className={styles.list}>
          <FaqList items={FAQ_ITEMS} classNames={{ accordion: styles.faqBackground, icon: styles.arrowIcon, title: styles.faqTitle, details: styles.faqDescription }} />
        </div>
      </div>
    </section>
  );
}
