import { BookOpen, Boxes, Camera, HeartHandshake } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { LeadBand } from "@/components/LeadBand";
import { SectionHeading } from "@/components/SectionHeading";
import { brand, trustNotes } from "@/data/site";

export default function AboutPage() {
  return (
    <>
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow={brand.name}
              title="我们不是先摆货架，而是先把水果讲明白"
              description="思雨水果小纸条第一版更像一个整理台：一边记录怎么挑水果，一边整理当季产地和拿货资源。等真实图片、联系方式和稳定货源慢慢补齐，这里会变成客户信任你的第一站。"
            />
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/#weekly" icon={BookOpen} variant="ghost">
                看本周主推
              </ButtonLink>
              <ButtonLink href="/#contact" icon={HeartHandshake}>
                咨询合作
              </ButtonLink>
            </div>
          </div>
          <div className="rounded-lg border border-leaf/12 bg-white p-6 shadow-soft">
            <Camera aria-hidden className="h-8 w-8 text-pulp" />
            <h2 className="mt-4 text-2xl font-bold text-ink">从抖音内容来的信任感</h2>
            <p className="mt-4 leading-8 text-ink/70">
              很多人买水果踩坑，不是因为不舍得花钱，而是不知道该看哪里。我们希望先把西瓜、荔枝、水蜜桃这些高频水果讲透，再把靠谱批次、适合人群和售后标准整理出来。
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white/72 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="第一版怎么定位"
            title="知识库、当季展示、拿货咨询和品牌官网放在一起"
            description="现在先不做登录、支付和数据库，把内容、页面和咨询链路跑通。后面可以继续加真实货源表、文章详情、客户案例和线上下单。"
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {trustNotes.map((note) => {
              const Icon = note.icon;
              return (
                <article key={note.title} className="rounded-lg border border-leaf/12 bg-white p-5 shadow-soft">
                  <Icon aria-hidden className="h-7 w-7 text-leaf" />
                  <h2 className="mt-3 font-bold text-ink">{note.title}</h2>
                  <p className="mt-2 text-sm leading-7 text-ink/68">{note.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
          {[
            {
              icon: BookOpen,
              title: "继续补挑选文章",
              detail: "每条抖音内容都可以整理成文章入口，让用户看完视频后有地方继续了解。"
            },
            {
              icon: Boxes,
              title: "继续补货源信息",
              detail: "有稳定批次后，再补真实图片、产地、箱规、价格区间和发货城市。"
            },
            {
              icon: HeartHandshake,
              title: "继续补合作案例",
              detail: "团购、水果店、礼盒客户的真实反馈，后面会比模板式介绍更有说服力。"
            }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-lg border border-leaf/12 bg-white p-5 shadow-soft">
                <Icon aria-hidden className="h-7 w-7 text-pulp" />
                <h2 className="mt-3 font-bold text-ink">{item.title}</h2>
                <p className="mt-2 text-sm leading-7 text-ink/68">{item.detail}</p>
              </article>
            );
          })}
        </div>
      </section>
      <LeadBand />
    </>
  );
}
