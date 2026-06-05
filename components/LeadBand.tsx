import { ClipboardList, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";

type LeadBandProps = {
  title?: string;
  description?: string;
};

export function LeadBand({
  title = "想买、想团、想问，都可以先找思雨",
  description = "自吃、送家里人、朋友一起团，或者小批量拿货，都可以先说说需求。价格和规格以当天为准。"
}: LeadBandProps) {
  return (
    <section className="bg-ink px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-peel">找思雨</p>
          <h2 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 leading-7 text-white/74">{description}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
          <ButtonLink href="/#contact" icon={ClipboardList} variant="light">
            发小纸条
          </ButtonLink>
          <ButtonLink href="/#contact" icon={MessageCircle} variant="outline">
            联系咨询
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
