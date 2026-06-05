"use client";

import { ClipboardCheck, ClipboardList, Send } from "lucide-react";
import { useMemo, useState } from "react";
import { brand, suitableFruitTypes } from "@/data/site";

type FormState = {
  name: string;
  contact: string;
  purchaseType: string;
  fruit: string;
  quantity: string;
  city: string;
  note: string;
};

const initialState: FormState = {
  name: "",
  contact: "",
  purchaseType: "自己吃",
  fruit: "",
  quantity: "",
  city: "",
  note: ""
};

export function NeedForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [copied, setCopied] = useState(false);

  const demandText = useMemo(
    () =>
      [
        "想问思雨的水果需求",
        `怎么称呼：${form.name || "待填写"}`,
        `联系方式：${form.contact || "待填写"}`,
        `用途：${form.purchaseType || "待填写"}`,
        `想要水果：${form.fruit || "待填写"}`,
        `大概数量：${form.quantity || "待填写"}`,
        `所在城市：${form.city || "待填写"}`,
        `补充说明：${form.note || "无"}`
      ].join("\n"),
    [form]
  );

  function updateField(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setCopied(false);
  }

  async function copyDemand() {
    try {
      await navigator.clipboard.writeText(demandText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form id="need-form" className="rounded-lg border border-leaf/12 bg-white p-5 shadow-soft sm:p-6">
      <div className="mb-5 flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-rind text-leaf">
          <ClipboardList aria-hidden className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-xl font-bold text-ink">把你想要的水果告诉我</h2>
          <p className="mt-1 text-sm leading-6 text-ink/62">
            不确定买哪款也没关系，先说用途、数量和城市，我帮你看看。
          </p>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-ink/76">
          怎么称呼你
          <input
            className="field"
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="比如：小李 / 王姐"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink/76">
          微信或电话
          <input
            className="field"
            value={form.contact}
            onChange={(event) => updateField("contact", event.target.value)}
            placeholder="方便联系您的微信或手机号"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink/76">
          自己吃 / 送人 / 朋友团 / 小批量拿货
          <select
            className="field"
            value={form.purchaseType}
            onChange={(event) => updateField("purchaseType", event.target.value)}
          >
            <option>自己吃</option>
            <option>送人</option>
            <option>朋友团</option>
            <option>小批量拿货</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink/76">
          想买什么水果
          <select
            className="field"
            value={form.fruit}
            onChange={(event) => updateField("fruit", event.target.value)}
          >
            <option value="">先选一个，不确定就备注里说</option>
            <option>西瓜</option>
            <option>荔枝</option>
            <option>水蜜桃</option>
            <option>葡萄</option>
            <option>芒果</option>
            <option>哈密瓜</option>
            {suitableFruitTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
            <option>其他，想让我们推荐</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink/76">
          大概数量
          <input
            className="field"
            value={form.quantity}
            onChange={(event) => updateField("quantity", event.target.value)}
            placeholder="比如：2箱 / 10份 / 先问问"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink/76">
          所在城市
          <input
            className="field"
            value={form.city}
            onChange={(event) => updateField("city", event.target.value)}
            placeholder="例如：杭州 / 广州 / 成都"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink/76 sm:col-span-2">
          补充说明
          <textarea
            className="field min-h-28 resize-y"
            value={form.note}
            onChange={(event) => updateField("note", event.target.value)}
            placeholder="比如：想甜一点、想送人、怕太熟、怕太硬、想几个人一起团等"
          />
        </label>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
        <p className="text-sm leading-6 text-ink/62">
          第一版还不能自动提交，记得加微信联系更快。微信号：{brand.contacts.wechat}；手机号：{brand.contacts.phone}；抖音号：{brand.contacts.douyin}
        </p>
        <button
          type="button"
          onClick={copyDemand}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-leaf px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-[#276c43] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
        >
          {copied ? (
            <ClipboardCheck aria-hidden className="h-4 w-4" />
          ) : (
            <Send aria-hidden className="h-4 w-4" />
          )}
          {copied ? "已复制，发给思雨吧" : "发给思雨看看"}
        </button>
      </div>
    </form>
  );
}
