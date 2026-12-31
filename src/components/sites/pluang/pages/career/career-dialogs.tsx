"use client";

import { cn } from "@/lib/utils";
import { Modal } from "../../shared/modal";
import careerTabStyles from "./career-tab.module.css";
import ourTeamCardStyles from "./our-team-card.module.css";
import readyJoinStyles from "./ready-join.module.css";

export const RECRUITMENT_STEPS = [
  {
    title: "Screening Kandidat",
    details: [
      "Setelah menerima aplikasi kamu, tim kami melakukan tinjauan menyeluruh. Kami menilai kualifikasi, keterampilan, dan kata kunci yang relevan dalam setiap CV untuk menemukan kandidat yang cocok. Kami mendokumentasikan catatan untuk menjaga konsistensi dan mengundang kandidat yang masuk kualifikasi kami ke tahap berikutnya.",
    ],
  },
  {
    title: "Wawancara",
    details: [
      "Kami mengevaluasi kandidat melalui wawancara telepon, video, dan tatap muka yang selaras dengan nilai-nilai kami.",
      "Manajemen tingkat senior (C-suite) kami juga bisa terlibat dalam proses wawancara, dan ini memberikan kesempatan untuk menilai kemampuan kandidat dalam menjelaskan konsep teknis, diskusi ide, dan keterampilan kerja sama.",
    ],
  },
  {
    title: "Penilaian Studi Kasus",
    details: [
      "Kami melakukan penilaian studi kasus yang disesuaikan dengan beberapa persyaratan pekerjaan tertentu. Ini membantu kami menilai kemampuan berpikir kritis, pemecahan masalah, dan keterampilan praktis kamu, sehingga kami dapat menilai potensi kontribusi kamu pada organisasi kami.",
    ],
  },
  {
    title: "Pemilihan dan Penawaran",
    details: [
      "Setelah menyelesaikan wawancara dan penilaian studi kasus, seleksi akhir didasarkan pada pengalaman, kinerja wawancara, dan kesesuaian budaya. Kandidat yang terpilih akan menerima tawaran pekerjaan resmi beserta rincian kompensasi, manfaat, dan tanggal mulai.",
      "Semua tawaran kami bergantung pada pemeriksaan verifikasi latar belakang yang telah selesai dan sesuai.",
    ],
  },
];

interface RecruitmentDialogProps {
  /** Open step, or null while closed. */
  step: number | null;
  onStep: (step: number) => void;
  onClose: () => void;
}

export function RecruitmentDialog({ step, onStep, onClose }: RecruitmentDialogProps) {
  return (
    <Modal open={step !== null} onClose={onClose} label="Proses Rekrutmen">
      <div className={ourTeamCardStyles.modalRoot}>
        <div className={ourTeamCardStyles.modalHeader}>
          <span className={ourTeamCardStyles.modalTitle}>Proses Rekrutmen</span>
        </div>
        <div className={ourTeamCardStyles.tabWrapper}>
          <div className={careerTabStyles.tabContainer}>
            <div className={careerTabStyles.tabsFlexContainer} role="tablist" aria-label="Tahap rekrutmen">
              {RECRUITMENT_STEPS.map(({ title }, index) => (
                <button
                  key={title}
                  type="button"
                  role="tab"
                  className={cn(careerTabStyles.tabButton, index === step && careerTabStyles.tabButtonSelected)}
                  aria-selected={index === step}
                  onClick={() => onStep(index)}
                >
                  <span className={careerTabStyles.tabLabel}>{title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className={ourTeamCardStyles.contentWrapper}>
          {step !== null && RECRUITMENT_STEPS[step].details.map((detail) => (
            <span key={detail} className={ourTeamCardStyles.descriptionText}>{detail}</span>
          ))}
        </div>
      </div>
    </Modal>
  );
}

export function InterviewTipsDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} label="Tips untuk Sukses dalam Wawancara">
      <div className={readyJoinStyles.modalWrapper}>
        <div className={readyJoinStyles.modalHeader}>
          <div className={readyJoinStyles.modalTitle}>Tips untuk Sukses dalam Wawancara</div>
        </div>
        <div className={readyJoinStyles.modalContent}>
          <div className={readyJoinStyles.modalDescription}>Di Pluang, wawancara adalah tentang membangun hubungan dua arah. Berikut adalah beberapa tips berharga yang yang bisa membantu kamu untuk menyelesaikan proses wawancara kami dengan baik</div>
          <ul className={readyJoinStyles.tipsList}>
            <li className={readyJoinStyles.tipsItem}>
              <span className={readyJoinStyles.tipsItemTitle}>
                Eksplor Pluang dan cari tahu tentang Fintech:
                <span className={readyJoinStyles.tipsItemDescription}>Pahami misi, nilai, produk, dan pencapaian terbaru kami agar sejalan dengan budaya kami. Tetap terkini dengan tren industri, inovasi, dan teknologi terkini seperti AI dan pembayaran digital untuk menunjukkan antusiasme kamu.</span>
              </span>
            </li>
            <li className={readyJoinStyles.tipsItem}>
              <span className={readyJoinStyles.tipsItemTitle}>
                Pahami pentingnya kolaborasi jarak jauh:
                <span className={readyJoinStyles.tipsItemDescription}>Kenali dengan baik alat-alat kerja jarak jauh seperti software untuk video konferensi dan manajemen proyek agar terbiasa dengan komunikasi antar negara. Bagikan pengalaman kamu dalam berkolaborasi dengan tim jarak jauh dengan efektif.</span>
              </span>
            </li>
            <li className={readyJoinStyles.tipsItem}>
              <span className={readyJoinStyles.tipsItemTitle}>
                Kemenangan kamu sebelumnya bisa membuat perbedaan:
                <span className={readyJoinStyles.tipsItemDescription}>Hubungkan pengalaman kerja kamu sebelumnya dengan posisi yang sedang kamu lamar dan tonjolkan prestasi yang relevan untuk menunjukkan bagaimana pengalaman tersebut sejalan dengan tujuan perusahaan kami.</span>
              </span>
            </li>
            <li className={readyJoinStyles.tipsItem}>
              <span className={readyJoinStyles.tipsItemTitle}>
                Kenali pewawancara kamu:
                <span className={readyJoinStyles.tipsItemDescription}>Dapatkan nama pewawancara kamu dari tim kami. Teliti pewawancara tersebut untuk memahaminya dengan lebih baik dan untuk meningkatkan jawaban kamu selama wawancara nantinya.</span>
              </span>
            </li>
            <li className={readyJoinStyles.tipsItem}>
              <span className={readyJoinStyles.tipsItemTitle}>
                Siapkan pertanyaan kamu:
                <span className={readyJoinStyles.tipsItemDescription}>Tunjukkan seberapa tertarik kamu mengetahui lebih lanjut mengenai perusahaan kami dan posisi pekerjaan yang kamu lamar. Lagipula, wawancara tidak harus dilakukan secara satu arah saja.</span>
              </span>
            </li>
            <li className={readyJoinStyles.tipsItem}>
              <span className={readyJoinStyles.tipsItemTitle}>
                Lingkungan wawancara yang tepat:
                <span className={readyJoinStyles.tipsItemDescription}>Jika kamu sedang mengikuti wawancara online, pastikan kamu berada di tempat yang tenang dengan koneksi internet yang baik, untuk menghindari gangguan saat pada saat wawancara sedang berlangsung.</span>
              </span>
            </li>
          </ul>
          <div className={readyJoinStyles.modalFooter}>Ingat, beberapa petunjuk dan tips ini hanya bisa membimbing dan membantu kamu untuk mempersiapkan wawancara. Tetaplah menjadi apa adanya, autentik, dan tunjukkan semangat kamu untuk pekerjaan yang kamu lamar. 🌟</div>
        </div>
      </div>
    </Modal>
  );
}
