import { cn } from "@/lib/utils";
import { PageShell } from "../../shared/page-shell";
import { FaqBreadcrumbs } from "./faq-breadcrumbs";
import { FaqHub } from "./faq-hub";
import { FloatingBadge } from "./floating-badge";
import { ChatFab } from "./chat-fab";
import faqCardsStyles from "./faq-cards.module.css";
import faqCommonStyles from "./faq-common.module.css";

export function FaqPage() {
  return (
    <PageShell theme="solid" widget={false}>
      <div className={faqCardsStyles.page}>
        <div className={cn(faqCommonStyles.container, faqCardsStyles.container)}>
          <FaqBreadcrumbs />
          <FaqHub />
          <FloatingBadge />
          <ChatFab />
        </div>
      </div>
    </PageShell>
  );
}
