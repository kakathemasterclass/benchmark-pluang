import type { Metadata } from "next";
import { PromoReferralPromoPage } from "@/components/sites/pluang/pages/promo-referral-promo";

export const metadata: Metadata = {
  title: "Promo Pluang | Info Promo Menarik Terkait Berinvestasi di Pluang",
  description: "Temukan Informasi tentang promosi menarik di aplikasi Pluang seperti cashback top up investasi, bonus rewards, dan promo lainnya demi investasi yang lebih cuan.",
};

export default function Page() {
  return <PromoReferralPromoPage />;
}
