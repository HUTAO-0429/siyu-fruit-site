import { MessageCircle } from "lucide-react";
import clsx from "clsx";
import { ButtonLink } from "@/components/ButtonLink";

type FruitCardProps = {
  fruit: {
    name: string;
    origin: string;
    spec: string;
    taste: string;
    customers: string;
    afterSale: string;
    theme: string;
    accent: string;
    dot: string;
  };
  compact?: boolean;
};

export function FruitCard({ fruit, compact = false }: FruitCardProps) {
  return (
    <article className="overflow-hidden rounded-lg border border-leaf/12 bg-white shadow-soft">
      <div className={clsx("fruit-sheen bg-gradient-to-br p-5", fruit.theme)}>
        <div className="relative flex min-h-28 items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-ink/62">当前可咨询</p>
            <h3 className="mt-1 text-2xl font-bold text-ink">{fruit.name}</h3>
          </div>
          <div
            className={clsx(
              "grid h-16 w-16 place-items-center rounded-lg text-white shadow-soft",
              fruit.accent
            )}
            aria-hidden
          >
            <span className={clsx("h-5 w-5 rounded-full", fruit.dot)} />
          </div>
        </div>
      </div>
      <div className="space-y-4 p-5">
        <div className="grid gap-3 text-sm text-ink/76">
          <p>
            <span className="font-semibold text-ink">产地示例：</span>
            {fruit.origin}
          </p>
          <p>
            <span className="font-semibold text-ink">规格示例：</span>
            {fruit.spec}
          </p>
          <p>
            <span className="font-semibold text-ink">口感特点：</span>
            {fruit.taste}
          </p>
          {!compact ? (
            <>
              <p>
                <span className="font-semibold text-ink">适合客户：</span>
                {fruit.customers}
              </p>
              <p>
                <span className="font-semibold text-ink">售后提醒：</span>
                {fruit.afterSale}
              </p>
            </>
          ) : null}
        </div>
        <ButtonLink
          href="/#contact"
          icon={MessageCircle}
          className="w-full"
        >
          咨询拿货
        </ButtonLink>
      </div>
    </article>
  );
}
