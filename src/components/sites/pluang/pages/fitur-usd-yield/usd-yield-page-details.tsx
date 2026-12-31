import { cn } from "@/lib/utils";
import { Carousel, CarouselSlide } from "../../shared/carousel";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import styles from "./usd-yeild-page-details.module.css";

const SLIDE_CONTAINERS = [
  {
    div: "1",
    div2: <>{"Pada 1 Oktober, kamu mempunyai Saldo USD senilai "}<span style={{ fontWeight: "var(--pl-font-weight-semibold)" }}>$10.000</span>{" dengan "}<span style={{ fontWeight: "var(--pl-font-weight-semibold)" }}>3,38%</span>{" yield per tahun*. Kami akan membayarkan yield setiap bulan berdasarkan rata-rata harian Saldo USD kamu setiap bulan."}</>,
    image: "Step1Id.webp",
    image2: "Step1IdMb.webp",
  },
  {
    div: "2",
    div2: <>{"Pembayaran yield dilakukan pada "}<span style={{ fontWeight: "var(--pl-font-weight-semibold)" }}>tanggal 5 setiap bulannya</span>. Kamu bisa melihatnya di halaman Saldo atau halaman Riwayat Transaksi.</>,
    image: "Step2Id.webp",
    image2: "Step2IdMb.webp",
  },
  {
    div: "3",
    div2: <>{"Pada bulan Oktober tahun depan, kamu akan mendapatkan "}<span style={{ fontWeight: "var(--pl-font-weight-semibold)" }}>{"${totalYieldPaid}"}</span>{" dari Yield Saldo USD."}</>,
    image: "Step3Id.webp",
    image2: "Step3IdMb.webp",
  },
];

export function USDYieldPageDetails() {
  return (
    <div className={styles.calcContainer}>
      <div className={cn("title-4", styles.calcHeading)}>Perhitungan Yield USD</div>
      <div className={styles.sliderBox}>
        <Carousel options={{ perMove: 1, arrows: true, autoplay: true, type: "fade", gap: "1rem", speed: 1000, pauseOnHover: false, pauseOnFocus: false, perPage: 1, interval: 5000, pagination: false }}>
          {SLIDE_CONTAINERS.map((item, index) => (
            <CarouselSlide key={index}>
              <div className={styles.slideContainer}>
                <div className={styles.leftWrapper}>
                  <div className={styles.slideStep}>
                    <div className="body-text-2">{item.div}</div>
                  </div>
                  <div className="subtitle-1">{item.div2}</div>
                  <div className={cn("body-text-2", styles.descriptionContent)}>Harap diingat bahwa perhitungan ini hanya estimasi, dengan asumsi kamu tidak melakukan top up tambahan, penarikan saldo, atau transaksi lainnya sepanjang tahun.</div>
                </div>
                <div className={styles.rightWrapper}>
                  <PageImage className={cn(styles.slideImage, styles.slideImageDesktop)} file={item.image} width={640} height={346} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                  <PageImage className={cn(styles.slideImage, styles.slideImageMobile)} file={item.image2} width={320} height={292} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                </div>
              </div>
            </CarouselSlide>
          ))}
        </Carousel>
      </div>
      <div className={cn("caption-text", styles.calculationNote)}>
        {"* Member Pluang Plus akan mendapatkan "}
        <span>3,38 p.a.</span>
        {" | Pengguna Pluang reguler akan mendapatkan "}
        <span>0,63% p.a.</span>
      </div>
      <div className={cn("caption-text", styles.calculationNote)}>
        {"Tingkat yield dapat berubah sewaktu-waktu tergantung pada fluktuasi suku bunga AS. Baca "}
        <PageLink href="/tnc/usd-yield-tnc">{"Syarat & Ketentuan"}</PageLink>
        {" kami."}
      </div>
    </div>
  );
}
