"use client";

import { useState } from "react";
import { Carousel, CarouselSlide } from "../../shared/carousel";
import { Modal } from "../../shared/modal";
import { PageImage } from "../../shared/page-image";
import styles from "./testimonial.module.css";

const TESTIMONIALS = [
  {
    content: "Pengalaman pertama saya ikut trading competition di Pluang dengan volume 10 miliar dan berhasil mendapatkan 200 juta dalam 67 hari menjadi momen yang sangat memorable, membuat saya percaya bahwa “Selalu ada uang dalam setiap Pluang.” Fitur Pluang+ juga sangat membantu karena memberi saya banyak insight terkait crypto dan market US, ditambah dengan berita yang selalu up-to-date sehingga membuat saya semakin rajin mencari informasi dan lebih termotivasi untuk terus cuan bersama Pluang. Harapan saya ke depannya, semoga Pluang semakin liquid orderbook-nya dan semakin ramai penggunanya.",
    image: "user1.webp",
    name: "Albert Satria Gemilang",
    role: "Pengguna Pluang",
  },
  {
    content: "Bagi saya, dapat menggunakan aplikasi dalam negeri seperti Pluang untuk membeli dan mengakses saham US sangat menguntungkan, apalagi karena platform ini resmi dengan perhitungan pajak yang transparan dan jelas. Fitur US Stocks Option menjadi yang paling membantu dalam berinvestasi, dan berkat Pluang saya berhasil mencatat pencapaian terbesar berupa pertumbuhan portofolio yang stabil dan konsisten. Harapan pribadi saya, semoga Pluang terus bertumbuh menjadi platform yang sustainable, reliable, dan aman bagi investor Indonesia.",
    image: "user2.webp",
    name: "Zefanya Ajiningrat Wibowo",
    role: "Pengguna Pluang",
  },
  {
    content: "Pernah suatu kali saya beli saham NVDA pas harganya lagi murah banget dan dalam waktu singkat naik sekitar 30%, itu jadi pengalaman terbaik saya bersama Pluang. Fitur yang menurut saya unik adalah trading activity karena bisa lihat orang lain jual atau beli, ditambah kemudahan top up 24 jam walau belakangan agak suka nyangkut, dan biasanya saya juga pakai limit order. Berinvestasi di Pluang juga bikin net worth saya naik signifikan dibanding saat main saham Indonesia, apalagi proses pindah antara saham dan crypto terasa cepat. Ke depannya, saya berharap Pluang bisa menyediakan lebih banyak pilihan saham US terutama yang baru IPO, serta mempercepat verifikasi top up di malam hari supaya tidak kelewat kesempatan diskon tak terduga.",
    image: "user3.webp",
    name: "Ryan Daniel",
    role: "Pengguna Pluang",
  },
  {
    content: "Pengalaman terbaik saya menggunakan Pluang adalah saat memanfaatkan fitur option yang mereka sediakan, ditambah dengan proses withdrawal yang hampir instan sehingga sangat memudahkan saya dalam melakukan day trading. Fitur option serta kemudahan deposit dan withdrawal crypto menjadi yang paling membantu saya dalam berinvestasi. Berkat fitur tersebut, saya berhasil mengubah modal 20 juta menjadi 600 juta dalam kurun waktu 6 bulan di market option, terutama karena saya bisa mengambil posisi besar untuk membeli di saat tepat ketika tarif Trump diturunkan. Ke depannya, saya berharap Pluang dapat menambahkan lebih banyak aset US agar investor Indonesia bisa mendapatkan akses saham yang lebih beragam, serta mempercepat listing saham US sehingga kami bisa berinvestasi lebih cepat dan mendahului tren yang akan datang.",
    image: "user4.webp",
    name: "Abyaz Nabeel Fazl Mahardhika",
    role: "Pengguna Pluang",
  },
  {
    content: "Kolaborasi antara Pluang dan KiN ini terasa bermakna. Mendapatkan pengenalan investasi sejak dini adalah peluang yang masih jarang terjadi, khususnya di Indonesia. Saat anak-anak belajar lewat bermain, para orang tua juga bisa menemukan cara baru untuk mengelola keuangan dan menabung demi generasi berikutnya. Kami merasa bangga dan senang bisa mendapatkan dukungan serta kesempatan berkolaborasi bersama Pluang.",
    image: "user5.webp",
    name: "Kartika Winata",
    role: "Co-Founder of KiN Space",
  },
  {
    content: "Sebagai anggota Bursa CFX dengan izin resmi sebagai Pedagang Aset Keuangan Digital (PAKD), Pluang memiliki peran strategis dalam pengembangan ekosistem aset keuangan digital di Indonesia. Bursa CFX memberikan apresiasi atas kontribusi Pluang, yang tidak hanya berfokus pada inovasi produk, tetapi juga menunjukkan komitmen kuat dalam meningkatkan edukasi dan literasi masyarakat terkait aset kripto. Kolaborasi sinergis antara Bursa CFX dan Pluang menjadi fondasi penting dalam mewujudkan visi pengembangan industri aset keuangan digital termasuk aset kripto, baik di tingkat regional maupun global.",
    image: "user7.webp",
    name: "Subani",
    role: "Direktur Utama PT Central Finansial X (CFX)",
  },
  {
    content: "Badan Pengawas Perdagangan Berjangka Komoditi (Bappebti) bersama seluruh pelaku industri terus berupaya membangun ekosistem Perdagangan Berjangka Komoditi (PBK) yang aman, transparan, dan sesuai regulasi. Untuk itu, Bappebti mengapresiasi PT Pluang Emas Sejahtera sebagai salah satu Pedagang Emas Digital di Indonesia yang terus berkomitmen mewujudkan tata kelola perusahaan yang baik, patuh pada regulasi serta mengutamakan perlindungan kepada pelanggan/konsumen. Ke depan, PT Pluang Emas Sejahtera diharapkan terus mendorong penguatan literasi dan inklusi keuangan kepada masyarakat Indonesia.",
    image: "user8.webp",
    name: "Tirta Karma Senjaya",
    role: "Kepala Bappebti",
  },
];

export function Testimonial() {
  const [reading, setReading] = useState<number | null>(null);
  const item = TESTIMONIALS[reading ?? 0];

  return (
    <div className={styles.gradientBackground}>
      <div className={styles.heading}>Apa kata mereka tentang Pluang</div>
      <div
        className={styles.testimonialSection}
        // Handled here because the carousel copies slides, and copies have no React handlers of their own.
        onClick={(event) => {
          const button = (event.target as Element).closest<HTMLButtonElement>("button[data-index]");
          if (button) setReading(Number(button.dataset.index));
        }}
      >
        <Carousel options={{ type: "loop", gap: "1rem", perPage: 3, drag: "free", autoScroll: true, breakpoints: { 600: { perPage: 1 }, 900: { perPage: 2 } } }}>
          {TESTIMONIALS.map((testimonial, index) => (
            <CarouselSlide key={testimonial.name}>
              <div className={styles.card}>
                <div className={styles.content}>{testimonial.content}</div>
                <button className={styles.seeMoreBtn} type="button" data-index={index}>Lihat selengkapnya</button>
                <div className={styles.userSay}>
                  <div className={styles.userName}>
                    <PageImage file={testimonial.image} width={52} height={52} alt="" />
                    <div className={styles.name}>{testimonial.name}<span>{testimonial.role}</span></div>
                  </div>
                  <PageImage className={styles.commaIcon} file="comma.webp" width={52} height={52} alt="" />
                </div>
              </div>
            </CarouselSlide>
          ))}
        </Carousel>
      </div>
      <Modal open={reading !== null} onClose={() => setReading(null)} label={item.name}>
        <div className={styles.content2}>{item.content}</div>
        <div className={styles.userSay}>
          <div className={styles.userName}>
            <PageImage file={item.image} width={52} height={52} alt="" />
            <div className={styles.name2}>{item.name}<span>{item.role}</span></div>
          </div>
          <PageImage file="comma.webp" width={52} height={52} alt="" />
        </div>
      </Modal>
    </div>
  );
}
