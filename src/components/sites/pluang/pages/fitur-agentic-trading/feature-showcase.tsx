import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { WorkflowDemo } from "./workflow-demo";
import chatDemoFrameStyles from "./chat-demo-frame.module.css";
import demosStyles from "./demos.module.css";
import featureShowcaseStyles from "./feature-showcase.module.css";

const ALLOC_HOTS: { className?: string; span: string; width: string }[] = [
  { className: demosStyles.allocHot, span: "TECH", width: "41%" },
  { span: "CRYPTO", width: "22%" },
  { span: "EMAS", width: "18%" },
  { span: "SAHAM ID", width: "12%" },
  { span: "UANG TUNAI", width: "7%" },
];

const THS = [
  { th: "Metrik" },
  { th: "BBCA" },
  { th: "BBRI" },
];

const BRIEF_LINES = [
  {
    briefChip: "NVDA",
    text: <b className={demosStyles.up}>+2,4%</b>,
    text2: " usai panduan datacenter terlampaui — posisi terbesarmu, kini 18% portofolio.",
  },
  {
    briefChip: "BTC",
    text: <b className={demosStyles.up}>+1,8%</b>,
    text2: " mengikuti sentimen risk-on; aturan DCA-mu beli lagi Jumat.",
  },
  { briefChip: "XAU", text: <b className={demosStyles.down}>−0,3%</b>, text2: " — hedge emasmu sedikit turun saat yield naik." },
];

const RAILS = [
  {
    b: "Tidak melebihi batas yang telah ditentukan",
    railDesc: "Semua batasan berada di server dan akan selalu berlaku bahkan saat Pluang Agentic Trading malfungsi.",
  },
  { b: "Tidak mengeksekusi order tanpa konfirmasi", railDesc: "Setiap order selalu menunggu konfirmasimu sebelum diproses." },
  {
    b: "Kamu dapat memutus koneksi kapan saja",
    railDesc: "Nonaktifkan Pluang Agentic Trading kapan saja, bahkan saat di tengah proses berlangsung.",
  },
];

export function FeatureShowcase() {
  return (
    <section className={featureShowcaseStyles.section}>
      <div className={featureShowcaseStyles.wrap}>
        <div className={featureShowcaseStyles.heading}>
          <div className={featureShowcaseStyles.title}>Atur sekali, lihat hasilnya</div>
          <div className={featureShowcaseStyles.lede}>Setiap contoh di bawah dimulai dari satu pesan ke asistenmu. Analisis bisa digunakan sejak hari pertama. Trading hanya berjalan atas instruksimu, mengikuti batas yang kamu tentukan, dan selalu atas persetujuanmu.</div>
        </div>
        <div className={featureShowcaseStyles.tool}>
          <div className={featureShowcaseStyles.toolCopy}>
            <div className={featureShowcaseStyles.toolLabel}>Analis portofolio</div>
            <div className={featureShowcaseStyles.toolTitle}>Tanya apa pun dari data portofoliomu</div>
            <div className={featureShowcaseStyles.toolDesc}>Pluang Agentic akan menjawab sesuai data portofolio aslimu dan harga saat ini, bukan hanya screenshot yang kamu salin.</div>
          </div>
          <div className={featureShowcaseStyles.toolDemo}>
            <div className={chatDemoFrameStyles.demo}>
              <div className={chatDemoFrameStyles.promptBubble}>
                <div className={chatDemoFrameStyles.bubbleText}>{"\"Apakah portofolio saya terlalu banyak di teknologi?\""}</div>
              </div>
              <div className={chatDemoFrameStyles.widget}>
                <div className={demosStyles.answer}>
                  {"Ya — lebih banyak dari dugaanmu. Teknologi kini "}
                  <b>41% dari portofoliomu</b>
                  , naik dari 29% sejak April, didorong NVDA (+38%):
                </div>
                <div className={demosStyles.alloc}>
                  {ALLOC_HOTS.map((item, index) => (
                    <div key={index} className={cn(demosStyles.allocRow, item.className)}>
                      <span>{item.span}</span>
                      <div className={demosStyles.allocBar}><i style={{ width: item.width }} /></div>
                      <em>{item.width}</em>
                    </div>
                  ))}
                </div>
                <div className={demosStyles.bridge}>{"Mau mengatur ulang? "}<b>Order bisa disiapkan setelah kamu konfirmasi.</b></div>
              </div>
              <div className={chatDemoFrameStyles.fine}>Hanya sebagai ilustrasi. Analisis merupakan alat bantu, bukan saran investasi.</div>
            </div>
          </div>
        </div>
        <div className={cn(featureShowcaseStyles.tool, featureShowcaseStyles.flip)}>
          <div className={featureShowcaseStyles.toolCopy}>
            <div className={featureShowcaseStyles.toolLabel}>Riset Pasar</div>
            <div className={featureShowcaseStyles.toolTitle}>Riset aset apa pun dengan data real time</div>
            <div className={featureShowcaseStyles.toolDesc}>Fundamental, pergerakan harga, dan konteks lintas Saham AS dan Indonesia, Crypto, Emas, dan Reksa Dana — dalam bahasa Indonesia atau Inggris.</div>
          </div>
          <div className={featureShowcaseStyles.toolDemo}>
            <div className={chatDemoFrameStyles.demo}>
              <div className={chatDemoFrameStyles.promptBubble}>
                <div className={chatDemoFrameStyles.bubbleText}>{"\"Bandingkan BBCA dan BBRI dari fundamentalnya.\""}</div>
              </div>
              <div className={chatDemoFrameStyles.widget}>
                <table className={demosStyles.compare}>
                  <thead>
                    <tr>
                      {THS.map((item, index) => (
                        <th key={index}>{item.th}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Rasio P/E</td>
                      <td>23.1×</td>
                      <td className={demosStyles.win}>11.8×</td>
                    </tr>
                    <tr>
                      <td>ROE</td>
                      <td className={demosStyles.win}>21.4%</td>
                      <td>19.2%</td>
                    </tr>
                    <tr>
                      <td>Yield Dividen</td>
                      <td>2.1%</td>
                      <td className={demosStyles.win}>5.6%</td>
                    </tr>
                    <tr>
                      <td>Rasio NPL</td>
                      <td className={demosStyles.win}>1.9%</td>
                      <td>2.8%</td>
                    </tr>
                  </tbody>
                </table>
                <div className={demosStyles.answer}>
                  {"Singkatnya: "}
                  <b>BBCA adalah kualitas premium, BBRI fokus di nilai-dan-yield.</b>
                  {" Mau gambaran 5 tahun atau konsensus analis berikutnya?"}
                </div>
              </div>
              <div className={chatDemoFrameStyles.fine}>Hanya sebagai ilustrasi. Analisis merupakan alat bantu, bukan saran investasi.</div>
            </div>
          </div>
        </div>
        <div className={featureShowcaseStyles.tool}>
          <div className={featureShowcaseStyles.toolCopy}>
            <div className={featureShowcaseStyles.toolLabel}>Otomatis non-stop</div>
            <div className={featureShowcaseStyles.toolTitle}>Instruksi tetap, diawasi sepanjang waktu</div>
            <div className={featureShowcaseStyles.toolDesc}>Agenmu akan tetap bekerja setiap saat, memantau kondisi, dan mengeksekusi order setelah mendapatkan konfirmasi.</div>
          </div>
          <div className={featureShowcaseStyles.toolDemo}>
            <div className={chatDemoFrameStyles.demo}>
              <div className={chatDemoFrameStyles.promptBubble}>
                <div className={chatDemoFrameStyles.bubbleText}>{"\"Beli $500 NVDA tiap kali turun 3%.\""}</div>
              </div>
              <div className={chatDemoFrameStyles.widget}>
                <WorkflowDemo />
              </div>
              <div className={chatDemoFrameStyles.fine}>Hanya sebagai ilustrasi. Analisis merupakan alat bantu, bukan saran investasi.</div>
            </div>
          </div>
        </div>
        <div className={cn(featureShowcaseStyles.tool, featureShowcaseStyles.flip)}>
          <div className={featureShowcaseStyles.toolCopy}>
            <div className={featureShowcaseStyles.toolLabel}>Eksekusi terkonfirmasi</div>
            <div className={featureShowcaseStyles.toolTitle}>Setiap order selalu dalam kendalimu</div>
            <div className={featureShowcaseStyles.toolDesc}>Order hanya akan diproses setelah konfirmasimu.</div>
          </div>
          <div className={featureShowcaseStyles.toolDemo}>
            <div className={chatDemoFrameStyles.demo}>
              <div className={chatDemoFrameStyles.promptBubble}>
                <div className={chatDemoFrameStyles.bubbleText}>{"\"Pangkas eksposur teknologiku ke 30%.\""}</div>
              </div>
              <div className={chatDemoFrameStyles.widget}>
                <div className={demosStyles.uiStack}>
                  <div className={cn(demosStyles.uiCard, demosStyles.uiAccount)}>
                    <div className={demosStyles.accountLabel}>Portofolio Kamu</div>
                    <div className={demosStyles.accountValue}>
                      $2,000.00
                      <small>▲ +$54,20 minggu ini</small>
                    </div>
                  </div>
                  <div className={demosStyles.uiCard}>
                    <div className={demosStyles.notif}>
                      <div className={demosStyles.notifApp}>
                        <PageImage file="pluangCircleLogo.webp" width={38} height={38} alt="Pluang" />
                      </div>
                      <div className={demosStyles.notifBody}>
                        <b>Konfirmasi order agenmu</b>
                        <div className={demosStyles.notifDesc}>Jual $310 NVDA di ~$172,40. Eksposur teknologimu akan menjadi 30,2%.</div>
                      </div>
                      <span className={demosStyles.notifWhen}>Sekarang</span>
                    </div>
                  </div>
                  <div className={cn(demosStyles.uiCard, demosStyles.uiKill)}>
                    <div>
                      <b>Koneksi Pluang Agentic</b>
                      <small>Kamu bisa nonaktifkan kapan pun</small>
                    </div>
                    <div className={demosStyles.toggle} aria-hidden={true} />
                  </div>
                </div>
              </div>
              <div className={chatDemoFrameStyles.fine}>Hanya sebagai ilustrasi. Analisis merupakan alat bantu, bukan saran investasi.</div>
            </div>
          </div>
        </div>
        <div className={featureShowcaseStyles.tool}>
          <div className={featureShowcaseStyles.toolCopy}>
            <div className={featureShowcaseStyles.toolLabel}>Ringkasan pagi</div>
            <div className={featureShowcaseStyles.toolTitle}>Jadwalkan jawaban sesuai waktu preferensimu</div>
            <div className={featureShowcaseStyles.toolDesc}>Rangkuman sesi terakhir, dampaknya ke portofoliomu, dan apa yang perlu diperhatikan hari ini akan dikirim pada jam yang kamu tentukan.</div>
          </div>
          <div className={featureShowcaseStyles.toolDemo}>
            <div className={chatDemoFrameStyles.demo}>
              <div className={chatDemoFrameStyles.promptBubble}>
                <div className={chatDemoFrameStyles.bubbleText}>{"\"Briefing jam 7 pagi soal portofolio dan sesi AS semalam.\""}</div>
              </div>
              <div className={chatDemoFrameStyles.widget}>
                <div className={demosStyles.briefDate}>
                  <span>Senin · 20 Jul</span>
                  <span>{"Portofolio "}<b className={demosStyles.up}>+0,8%</b>{" semalam"}</span>
                </div>
                {BRIEF_LINES.map((item, index) => (
                  <div key={index} className={demosStyles.briefLine}>
                    <span className={demosStyles.briefChip}>{item.briefChip}</span>
                    <span>{item.text}{item.text2}</span>
                  </div>
                ))}
              </div>
              <div className={chatDemoFrameStyles.fine}>Hanya sebagai ilustrasi. Analisis merupakan alat bantu, bukan saran investasi.</div>
            </div>
          </div>
        </div>
        <div className={cn(featureShowcaseStyles.tool, featureShowcaseStyles.flip)}>
          <div className={featureShowcaseStyles.toolCopy}>
            <div className={featureShowcaseStyles.toolLabel}>Batasan Keamanan</div>
            <div className={featureShowcaseStyles.toolTitle}>Agen yang tahu batasnya</div>
            <div className={featureShowcaseStyles.toolDesc}>Pluang Agentic Trading diatur oleh batasan server Pluang, di luar jangkauan AI.</div>
          </div>
          <div className={featureShowcaseStyles.toolDemo}>
            <div className={chatDemoFrameStyles.demo}>
              <div className={chatDemoFrameStyles.promptBubble}>
                <div className={chatDemoFrameStyles.bubbleText}>{"\"Apa saja batasan Pluang Agentic Trading?\""}</div>
              </div>
              <div className={chatDemoFrameStyles.widget}>
                <div>
                  {RAILS.map((item, index) => (
                    <div key={index} className={demosStyles.rail}>
                      <div>
                        <b>{item.b}</b>
                        <div className={demosStyles.railDesc}>{item.railDesc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className={chatDemoFrameStyles.fine}>Hanya sebagai ilustrasi. Analisis merupakan alat bantu, bukan saran investasi.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
