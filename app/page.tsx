import Image from "next/image";
import {
  ClipboardList,
  Gift,
  HeartHandshake,
  MessageCircle,
  NotebookText,
  ShieldCheck,
  ShoppingBasket,
  Smile,
  Users
} from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { NeedForm } from "@/components/NeedForm";
import { SectionHeading } from "@/components/SectionHeading";
import { brand, seasonalFruits } from "@/data/site";

const heroTags = ["自吃", "给家里买", "朋友一起团", "小批量拿货"];

const easySteps = [
  "看看这周有没有想吃的",
  "不确定就先问我",
  "我会告诉你适合自吃还是送人",
  "确认数量和城市后再安排"
];

const afterSalesNotes = [
  "收到后尽量当天检查",
  "如果有坏果，记得拍外箱、面单和坏果照片",
  "我们会按实际情况处理",
  "不建议放太久再反馈，因为水果状态变化很快"
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div>
            <p className="inline-flex rounded-full bg-[#fff1c8] px-3 py-1.5 text-sm font-semibold text-ink/78">
              从抖音看到这里的朋友，先看看这周有什么
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight text-ink sm:text-5xl">
              {brand.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-ink/72 sm:text-lg">
              {brand.subtitle}
            </p>
            <p className="mt-4 max-w-2xl rounded-lg border border-peel/35 bg-white/78 p-4 text-sm leading-7 text-ink/70">
              不是每一批水果都完美，但我会尽量把适合谁买、怎么吃、怎么售后先说清楚。
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/#weekly" icon={ShoppingBasket}>
                看看这周水果
              </ButtonLink>
              <ButtonLink href="/#contact" icon={MessageCircle} variant="ghost">
                找思雨问问
              </ButtonLink>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {heroTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-leaf/12 bg-white/82 px-3 py-1.5 text-sm text-ink/68"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-lg border border-leaf/12 bg-white p-3 shadow-soft">
              <Image
                src="/images/hero-fruit-market.png"
                alt="摆满西瓜、荔枝、水蜜桃、葡萄、芒果和哈密瓜的水果摊"
                width={900}
                height={680}
                priority
                className="aspect-[4/3] w-full rounded-md object-cover"
              />
            </div>
            <div className="mt-4 rounded-lg border border-peel/35 bg-[#fff8df] p-4 text-sm leading-7 text-ink/72 shadow-soft lg:absolute lg:-bottom-5 lg:left-6 lg:right-6">
              <p className="font-semibold text-ink">思雨的小纸条</p>
              <p>今天有什么好吃的，先放在这里。想买水果，不用自己硬猜。</p>
            </div>
          </div>
        </div>
      </section>

      <section id="weekly" className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="这周水果"
            title="适合自吃、送人、朋友团的，我会分开说"
            description="规格先不写死，以当天为准。你想问哪款，就点“问问这款”。"
          />
          <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {seasonalFruits.map((fruit) => (
              <article key={fruit.name} className="rounded-lg border border-leaf/12 bg-white p-5 shadow-sm">
                <div className={`fruit-sheen mb-4 rounded-lg bg-gradient-to-br p-4 ${fruit.theme}`}>
                  <div className="relative flex min-h-20 items-end justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-ink/58">这周可问</p>
                      <h2 className="mt-1 text-2xl font-bold text-ink">{fruit.name}</h2>
                    </div>
                    <span className={`grid h-12 w-12 place-items-center rounded-lg ${fruit.accent}`}>
                      <span className={`h-4 w-4 rounded-full ${fruit.dot}`} />
                    </span>
                  </div>
                </div>
                <p className="text-sm leading-7 text-ink/72">{fruit.friendNote}</p>
                <div className="mt-4 space-y-2 rounded-lg bg-[#fffaf0] p-3 text-sm text-ink/68">
                  <p>
                    <span className="font-semibold text-ink">适合：</span>
                    {fruit.fit}
                  </p>
                  <p>
                    <span className="font-semibold text-ink">规格：</span>
                    以当天为准
                  </p>
                </div>
                <ButtonLink href="/#contact" icon={MessageCircle} className="mt-4 w-full">
                  问问这款
                </ButtonLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-to-buy" className="bg-white/70 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-7 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          <SectionHeading
            eyebrow="怎么买更省心"
            title="不用自己硬猜，先问清楚再买"
            description="水果不是标准答案，有时候同一种水果，不同批次吃起来差别很大。"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {easySteps.map((step, index) => (
              <div key={step} className="rounded-lg border border-leaf/12 bg-white p-4 shadow-sm">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-rind text-sm font-bold text-leaf">
                  {index + 1}
                </span>
                <p className="mt-3 text-sm font-semibold leading-6 text-ink">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="group-buy" className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-2">
          <article className="rounded-lg border border-leaf/12 bg-white p-6 shadow-sm">
            <Users aria-hidden className="h-8 w-8 text-leaf" />
            <h2 className="mt-4 text-2xl font-bold leading-tight text-ink">
              朋友一起团，或者小批量拿货，也可以问
            </h2>
            <p className="mt-3 leading-7 text-ink/70">
              如果你是团长、水果店、小店老板，或者只是几个朋友想一起买，可以先问当天有没有合适的批次和规格。量大一点会提前说清楚包装、发货和售后。
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/#contact" icon={MessageCircle}>
                问问能不能团
              </ButtonLink>
              <ButtonLink href="/#contact" icon={ClipboardList} variant="ghost">
                小批量拿货咨询
              </ButtonLink>
            </div>
          </article>

          <article className="rounded-lg border border-peel/35 bg-[#fff8df] p-6 shadow-sm">
            <Gift aria-hidden className="h-8 w-8 text-pulp" />
            <h2 className="mt-4 text-2xl font-bold leading-tight text-ink">
              想给家里人或朋友送点水果，也可以先问
            </h2>
            <p className="mt-3 leading-7 text-ink/70">
              有些水果适合自己吃，有些更适合送人。包装、成熟度、运输时间都会影响体验。你告诉我送给谁、什么时候要，我帮你看看有没有更合适的。
            </p>
            <ButtonLink href="/#contact" icon={HeartHandshake} className="mt-5 w-full sm:w-auto">
              问问送礼水果
            </ButtonLink>
          </article>
        </div>
      </section>

      <section id="after-sales" className="bg-[#f7fbef] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow="售后小提醒"
            title="水果是生鲜，有些话先说在前面"
            description="不敢说每一颗都完美，但遇到问题会把规则讲清楚。"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {afterSalesNotes.map((note) => (
              <div key={note} className="flex gap-3 rounded-lg border border-leaf/12 bg-white p-4 shadow-sm">
                <ShieldCheck aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-leaf" />
                <p className="text-sm leading-6 text-ink/70">{note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-7 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="找思雨"
              title="想买、想团、想问，都可以先找思雨"
              description="从抖音看到这里的朋友，直接说你想吃什么、几个人吃、在哪个城市就行。"
            />
            <div className="mt-5 rounded-lg border border-leaf/12 bg-white p-5 text-sm leading-8 text-ink/76 shadow-sm">
              <p>微信号：{brand.contacts.wechat}</p>
              <p>手机号：{brand.contacts.phone}</p>
              <p>抖音号：{brand.contacts.douyin}</p>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg bg-[#fff8df] p-4 text-sm leading-7 text-ink/70">
                <Smile aria-hidden className="mb-2 h-5 w-5 text-pulp" />
                不确定买什么，就把预算、人数和用途告诉我。
              </div>
              <div className="rounded-lg bg-rind/55 p-4 text-sm leading-7 text-ink/70">
                <NotebookText aria-hidden className="mb-2 h-5 w-5 text-leaf" />
                表单现在是小纸条格式，复制后加微信发我更快。
              </div>
            </div>
          </div>
          <NeedForm />
        </div>
      </section>
    </>
  );
}
