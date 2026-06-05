import { ClipboardList, FileText } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { LeadBand } from "@/components/LeadBand";
import { NeedForm } from "@/components/NeedForm";
import { SectionHeading } from "@/components/SectionHeading";
import {
  cooperationSteps,
  suitableFruitTypes,
  wholesaleClients
} from "@/data/site";

export default function WholesalePage() {
  return (
    <>
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="朋友团购 / 小批量拿货"
                title="先看你们怎么吃、怎么卖，再看适合哪一批"
                description="水果不能只看谁报得低。要看成熟度、物流时间、箱规、损耗和售后规则能不能接受。"
              />
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="#need-form" icon={ClipboardList}>
                  提交拿货需求
                </ButtonLink>
                <ButtonLink href="/#contact" icon={FileText} variant="ghost">
                  联系咨询
                </ButtonLink>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {wholesaleClients.map((client) => {
                const Icon = client.icon;
                return (
                  <article key={client.name} className="rounded-lg border border-leaf/12 bg-white p-5 shadow-soft">
                    <Icon aria-hidden className="h-7 w-7 text-leaf" />
                    <h2 className="mt-3 font-bold text-ink">{client.name}</h2>
                    <p className="mt-2 text-sm leading-6 text-ink/66">{client.need}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white/72 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="合作流程"
            title="把话说在前面，后面合作才顺"
            description="第一版先按咨询流程跑通：需求、匹配、确认、反馈。后面可以继续升级成在线表单或客户管理。"
          />
          <div className="mt-8 grid gap-5 md:grid-cols-4">
            {cooperationSteps.map((step, index) => (
              <article key={step.title} className="rounded-lg border border-leaf/12 bg-white p-5 shadow-soft">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-leaf text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h2 className="mt-4 font-bold text-ink">{step.title}</h2>
                <p className="mt-2 text-sm leading-6 text-ink/66">{step.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="适合拿货的水果类型"
              title="先从高频需求做起"
              description="这些类型更容易做内容、做团购、做门店陈列，也方便沉淀真实反馈。"
            />
            <div className="mt-6 grid gap-3">
              {suitableFruitTypes.map((type) => (
                <p key={type} className="rounded-lg border border-leaf/12 bg-white px-4 py-3 text-sm font-medium text-ink/76">
                  {type}
                </p>
              ))}
            </div>
          </div>
          <NeedForm />
        </div>
      </section>

      <section className="bg-[#fff7e6] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
          <article className="rounded-lg border border-peel/30 bg-white p-5 shadow-soft">
            <h2 className="text-xl font-bold text-ink">售后提醒</h2>
            <p className="mt-3 text-sm leading-7 text-ink/70">
              鲜果到货后请尽快验货。量大一点建议按批次记录箱数、箱号、签收时间和异常数量，坏果照片要包含外箱、面单和果面状态。
            </p>
          </article>
          <article className="rounded-lg border border-peel/30 bg-white p-5 shadow-soft">
            <h2 className="text-xl font-bold text-ink">结算提醒</h2>
            <p className="mt-3 text-sm leading-7 text-ink/70">
              第一版先不做在线支付。真实合作前需要单独确认价格、运费、发货时间、售后比例和结算方式，避免只看单价忽略损耗。
            </p>
          </article>
        </div>
      </section>
      <LeadBand />
    </>
  );
}
