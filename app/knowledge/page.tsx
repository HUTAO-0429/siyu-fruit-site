import { ArrowRight, BookOpen, ClipboardList } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { LeadBand } from "@/components/LeadBand";
import { SectionHeading } from "@/components/SectionHeading";
import { knowledgeArticles } from "@/data/site";

export default function KnowledgePage() {
  return (
    <>
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <SectionHeading
              eyebrow="水果挑选知识库"
              title="先教你怎么挑，再聊怎么买、怎么拿货"
              description="这些文章先用静态示例内容搭好结构，后面你发新的抖音视频，就能把脚本、要点和拿货提醒同步整理进来。"
            />
            <div className="rounded-lg border border-leaf/12 bg-white p-5 shadow-soft">
              <BookOpen aria-hidden className="h-7 w-7 text-leaf" />
              <p className="mt-3 text-sm leading-7 text-ink/72">
                知识库不是写给同行看的漂亮话，而是写给真正要买水果、卖水果、给客户解释水果的人看。每篇都尽量讲清楚：看哪里、别信什么、什么时候适合入手。
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {knowledgeArticles.map((article) => (
              <article key={article.slug} className="rounded-lg border border-leaf/12 bg-white p-5 shadow-soft">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-pulp">{article.fruit}</p>
                    <h2 className="mt-2 text-xl font-bold text-ink">{article.title}</h2>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-rind text-leaf">
                    <ArrowRight aria-hidden className="h-5 w-5" />
                  </span>
                </div>
                <p className="mt-4 text-sm leading-7 text-ink/70">{article.summary}</p>
                <div className="mt-5 grid gap-2">
                  {article.points.map((point) => (
                    <p key={point} className="rounded-lg bg-[#fff8e8] px-3 py-2 text-sm text-ink/76">
                      {point}
                    </p>
                  ))}
                </div>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="/#weekly" icon={BookOpen} variant="ghost">
                    {article.cta}
                  </ButtonLink>
                  <ButtonLink href="/#contact" icon={ClipboardList}>
                    问这类货源
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <LeadBand
        title="看到一类水果想拿货？"
        description="把你想看的水果、城市、数量和用途写清楚，我们再帮你判断适合自吃、送人、朋友团还是小批量。"
      />
    </>
  );
}
