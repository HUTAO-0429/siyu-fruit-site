import { brand, footerBadges, navItems } from "@/data/site";
import { ButtonLink } from "@/components/ButtonLink";
import { ClipboardList, MessageCircle, ShoppingBasket } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-leaf/10 bg-white/86 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <a href="/" className="inline-flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-leaf text-sm font-bold text-white">
              思雨
            </span>
            <span>
              <span className="block text-lg font-bold text-ink">{brand.name}</span>
              <span className="block text-sm text-ink/58">{brand.douyinLine}</span>
            </span>
          </a>
          <div className="mt-5 flex flex-wrap gap-2">
            {footerBadges.map((badge) => {
              const Icon = badge.icon;
              return (
                <span
                  key={badge.label}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-leaf/12 bg-rind/45 px-3 py-1.5 text-xs font-medium text-ink/72"
                >
                  <Icon aria-hidden className="h-3.5 w-3.5 text-leaf" />
                  {badge.label}
                </span>
              );
            })}
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold text-ink">首页板块</h2>
          <nav className="mt-4 grid grid-cols-2 gap-2 text-sm text-ink/68">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-leaf">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div>
          <h2 className="text-sm font-bold text-ink">找思雨</h2>
          <div className="mt-4 space-y-2 text-sm text-ink/70">
            <p>微信号：{brand.contacts.wechat}</p>
            <p>手机号：{brand.contacts.phone}</p>
            <p>抖音号：{brand.contacts.douyin}</p>
          </div>
          <div className="mt-5 grid gap-3">
            <ButtonLink href="/#buy" icon={ShoppingBasket}>
              我要买水果
            </ButtonLink>
            <ButtonLink href="/#contact" icon={ClipboardList} variant="ghost">
              发小纸条
            </ButtonLink>
            <ButtonLink href="/#group-buy" icon={MessageCircle} variant="ghost">
              朋友团购
            </ButtonLink>
          </div>
        </div>
        <p className="lg:col-span-3 text-sm text-ink/56">
          {brand.name}｜思雨帮你挑，少踩一点水果坑
        </p>
      </div>
    </footer>
  );
}
