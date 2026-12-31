import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import optionsPageStyles from "./options-page.module.css";
import whyInvestmentStyles from "../../shared/styles/why-investment.module.css";

const WHITE_COLORS = [
  {
    image: "underlyingAssets.webp",
    alt: "1",
    whiteColor: "650+ Saham Acuan",
    whiteColor2: "Trading 650+ options Saham AS dan ETF dengan berbagai tanggal kedaluwarsa dan strike price.",
  },
  {
    image: "advanceOptionsOrder.webp",
    alt: "2",
    whiteColor: "Advanced Order",
    whiteColor2: "Rencanakan Options Trading kamu dengan Advanced Order (tipe order limit, stop, dan stop limit).",
  },
  {
    image: "longAndshort.webp",
    alt: "3",
    whiteColor: "Long dan Short Options",
    whiteColor2: "Optimalkan strategi trading kamu dengan long dan short options.",
  },
  {
    image: "exerciseOptions.webp",
    alt: "4",
    whiteColor: "Exercise",
    whiteColor2: "Exercise kontrak kamu dengan mudah untuk memaksimalkan potensi trading.",
  },
];

export function WhyInvestment() {
  return (
    <div className="body-container">
      <h2 className={cn(whyInvestmentStyles.heading, optionsPageStyles.whiteColor)}>Kenapa trading Options di Pluang?</h2>
      <div className={whyInvestmentStyles.cardsSection}>
        {WHITE_COLORS.map((item, index) => (
          <div key={index} className={cn(whyInvestmentStyles.card, optionsPageStyles.whiteColor)}>
            <PageImage className={whyInvestmentStyles.cardMedia} file={item.image} width={120} height={120} alt={item.alt} />
            <div className={whyInvestmentStyles.cardContent}>
              <div className={cn(whyInvestmentStyles.cardTitle, optionsPageStyles.whiteColor)}>{item.whiteColor}</div>
              <div className={cn(whyInvestmentStyles.cardDescription, optionsPageStyles.whiteColor)}>{item.whiteColor2}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
