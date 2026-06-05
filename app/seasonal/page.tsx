import { ClipboardList } from "lucide-react";
import { FruitCard } from "@/components/FruitCard";
import { LeadBand } from "@/components/LeadBand";
import { SectionHeading } from "@/components/SectionHeading";
import { ButtonLink } from "@/components/ButtonLink";
import { seasonalFruits } from "@/data/site";

export default function SeasonalPage() {
  return (
    <>
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <SectionHeading
              eyebrow="当季水果"
              title="先把常见水果的产地、规格和售后提醒放清楚"
              description="这里不是固定货架，而是当季水果的整理页。真实拿货会随天气、产地、行情和物流每天变化。"
            />
            <div className="rounded-lg border border-leaf/12 bg-white p-5 shadow-soft">
              <p className="text-sm leading-7 text-ink/72">
                每个卡片都按拿货会问到的信息写：水果名称、产地示例、规格示例、口感特点、适合客户、售后提醒。后期可以继续加价格区间、到货城市和真实图片。
              </p>
              <ButtonLink href="/#contact" icon={ClipboardList} className="mt-4">
                提交拿货需求
              </ButtonLink>
            </div>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {seasonalFruits.map((fruit) => (
              <FruitCard key={fruit.name} fruit={fruit} />
            ))}
          </div>
        </div>
      </section>
      <LeadBand />
    </>
  );
}
