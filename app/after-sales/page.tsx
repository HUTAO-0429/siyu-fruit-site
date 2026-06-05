import { Camera, Clock, FileText, ShieldCheck } from "lucide-react";
import { LeadBand } from "@/components/LeadBand";
import { SectionHeading } from "@/components/SectionHeading";
import { afterSalesRules } from "@/data/site";

export default function AfterSalesPage() {
  return (
    <>
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <SectionHeading
              eyebrow="售后保障"
              title="坏果不可怕，怕的是没有标准"
              description="鲜果运输里，个别坏果和整箱异常要分开看。签收时间、照片证据、保存方式和批次记录，都会影响售后判断。"
            />
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "签收后及时反馈", icon: Clock },
                { label: "外箱面单都要拍", icon: Camera },
                { label: "量大按批次记录", icon: FileText }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rounded-lg border border-leaf/12 bg-white p-5 text-center shadow-soft">
                    <Icon aria-hidden className="mx-auto h-7 w-7 text-leaf" />
                    <p className="mt-3 text-sm font-semibold text-ink">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {afterSalesRules.map((rule) => (
              <article key={rule.title} className="rounded-lg border border-leaf/12 bg-white p-5 shadow-soft">
                <ShieldCheck aria-hidden className="h-7 w-7 text-leaf" />
                <h2 className="mt-3 text-lg font-bold text-ink">{rule.title}</h2>
                <p className="mt-2 text-sm leading-7 text-ink/68">{rule.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <LeadBand
        title="量大一点，建议先把售后口径确认清楚"
        description="不同水果损耗特点不一样，发货前把反馈时间、照片要求、赔付方式和结算方式讲明白，后面更省心。"
      />
    </>
  );
}
