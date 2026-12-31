import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import auraStepStyles from "./aura-step.module.css";
import howUseFeatureStyles from "../../shared/styles/how-use-feature.module.css";

const STEP_CARDS = [
  { stepNumber: "1", title: "Buka halaman detail aset. Ketuk tombol AI pada bagian atas.", image: "mockupStep1.webp" },
  { stepNumber: "2", title: "Tunggu beberapa saat sambil menunggu AI menyusun insight.", image: "mockupStep2.webp" },
  {
    stepNumber: "3",
    title: "Lihat ringkasan dan analisis lengkap untuk asetnya. Di sini kamu dapat menemukan insight fundamental, teknikal, dan lainnya.",
    image: "mockupStep3.webp",
  },
];

export function AuraStep() {
  return (
    <div className={auraStepStyles.stepWrapper}>
      <div className={cn("lora-font", auraStepStyles.headTitle)}>{"Mulai gunakan "}<span>Aura AI</span>{" dalam satu ketukan"}</div>
      <div className={auraStepStyles.gradientBoxWrapper}>
        <div className={auraStepStyles.gradientBox} />
      </div>
      <div className={auraStepStyles.stepCardWrapper}>
        <div className={cn(howUseFeatureStyles.cardContainer, auraStepStyles.boxContainer)}>
          <div className={cn(howUseFeatureStyles.stepCardWrapper, auraStepStyles.stepCardBox)}>
            <div className={cn(howUseFeatureStyles.stepContainer, auraStepStyles.stepContainer)}>
              {STEP_CARDS.map((item, index) => (
                <div key={index} className={howUseFeatureStyles.stepCard}>
                  <div className={howUseFeatureStyles.cardImageBox}>
                    <div className={howUseFeatureStyles.stepNumber}>{item.stepNumber}</div>
                    <div className={cn("body-text-2", howUseFeatureStyles.title)}>{item.title}</div>
                    <PageImage className={howUseFeatureStyles.stepImage} file={item.image} width={215} height={300} alt="Kartu fitur investasi Pluang" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
