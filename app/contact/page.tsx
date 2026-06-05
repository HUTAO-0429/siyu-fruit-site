import { ClipboardList, MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { NeedForm } from "@/components/NeedForm";
import { SectionHeading } from "@/components/SectionHeading";
import { brand } from "@/data/site";

export default function ContactPage() {
  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <SectionHeading
            eyebrow="联系我们"
            title="拿货、买果、合作，都先从需求说起"
            description="联系方式暂时用占位内容。你后面把微信、手机号、抖音号给我，我可以直接替换到全站。"
          />
          <div id="contact-methods" className="mt-6 grid gap-4">
            {[
              { label: "微信号", value: brand.contacts.wechat, icon: MessageCircle },
              { label: "手机号", value: brand.contacts.phone, icon: Phone },
              { label: "抖音号", value: brand.contacts.douyin, icon: ClipboardList }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.label} className="rounded-lg border border-leaf/12 bg-white p-5 shadow-soft">
                  <Icon aria-hidden className="h-7 w-7 text-leaf" />
                  <p className="mt-3 text-sm font-semibold text-ink/62">{item.label}</p>
                  <p className="mt-1 text-xl font-bold text-ink">{item.value}</p>
                </article>
              );
            })}
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <ButtonLink href="/#contact" icon={ClipboardList}>
              提交拿货需求
            </ButtonLink>
            <ButtonLink href="/#weekly" icon={MessageCircle} variant="ghost">
              先看当季水果
            </ButtonLink>
          </div>
        </div>
        <NeedForm />
      </div>
    </section>
  );
}
