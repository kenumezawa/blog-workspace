"use client";

import { useOptimistic, useState, useTransition } from "react";
import { Select as SelectPrimitive } from "radix-ui";

import type { Article, ArticleStatus } from "@/lib/db";
import { updateArticleStatus } from "@/app/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SelectContent, SelectItem } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type StageStatus = "done" | "active" | "todo";

const stages: {
  name: string;
  status: StageStatus;
  note?: string;
  subProgress?: string;
}[] = [
  { name: "ネタ", status: "done" },
  { name: "構成案", status: "done" },
  { name: "下書き", status: "done" },
  {
    name: "図解作成",
    status: "active",
    subProgress: "図解 1/3 完成",
    note: "神話と考古学の整合を図でどう見せるか検討中",
  },
  { name: "公開", status: "todo" },
  { name: "反響分析", status: "todo" },
];

const badgeVariantByStatus: Record<
  StageStatus,
  "secondary" | "default" | "outline"
> = {
  done: "secondary",
  active: "default",
  todo: "outline",
};

const badgeLabelByStatus: Record<StageStatus, string> = {
  done: "done",
  active: "active",
  todo: "todo",
};

const series: { name: string; count: number; selected?: boolean }[] = [
  { name: "建国の謎", count: 5, selected: true },
  { name: "平安の雅", count: 3 },
  { name: "戦国の風", count: 4 },
];

const statusStyles = {
  idea:      { label: "ネタ",   badge: "bg-amber-100 text-amber-700 border border-amber-200" },
  draft:     { label: "下書き", badge: "bg-slate-100 text-slate-700 border border-slate-200" },
  active:    { label: "作業中", badge: "bg-blue-100 text-blue-700 border border-blue-200" },
  published: { label: "公開済", badge: "bg-emerald-100 text-emerald-700 border border-emerald-200" },
} as const;

const diagramBadgeLabelByStatus: Record<StageStatus, string> = {
  done: "完成",
  active: "作成中",
  todo: "未着手",
};

const diagrams: { name: string; status: StageStatus }[] = [
  { name: "神武東征ルート図", status: "done" },
  { name: "系譜と欠史八代の関係図", status: "active" },
  { name: "神話と考古学の対応表", status: "todo" },
];

const aiSuggestions: string[] = [
  "系譜図は縦型より横型のタイムラインの方が世代の流れが伝わります",
  "考古学資料との対応は表より地図オーバーレイが効果的かもしれません",
];

function selectionClass(isSelected: boolean): string {
  return isSelected
    ? "ring-2 ring-blue-500 bg-blue-50"
    : "ring-1 ring-slate-200";
}

export function HomeClient({ articles }: { articles: Article[] }) {
  const [selectedStage, setSelectedStage] = useState("図解作成");
  const selectedStageStatus =
    stages.find((s) => s.name === selectedStage)?.status ?? "todo";

  const [activeTab, setActiveTab] = useState("all");

  const [optimisticArticles, setOptimisticStatus] = useOptimistic(
    articles,
    (current, update: { id: number; status: ArticleStatus }) =>
      current.map((a) =>
        a.id === update.id ? { ...a, status: update.status } : a
      )
  );
  const [, startTransition] = useTransition();

  const handleStatusChange = (id: number, status: ArticleStatus) => {
    startTransition(async () => {
      setOptimisticStatus({ id, status });
      await updateArticleStatus(id, status);
    });
  };

  const visibleArticles =
    activeTab === "all"
      ? optimisticArticles
      : optimisticArticles.filter((a) => a.status === activeTab);

  const selectedArticleId = optimisticArticles[0]?.id;

  return (
    <div className="flex h-screen flex-col font-sans">
      <header className="bg-black px-6 py-3 text-white">
        <h1 className="text-base font-bold">
          ブログ運営ワークスペース — 4ペイン構成
        </h1>
        <p className="mt-1 text-xs text-zinc-400">
          日本史 × 図解 × 漱石調 / 第1シリーズ「建国の謎」5本 / 6ステージライフサイクル
        </p>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <section className="flex-[1] overflow-y-auto border-r border-zinc-200 p-4">
          <h2 className="text-sm font-bold text-zinc-900">PANE 1 / シリーズ</h2>
          <p className="mt-1 text-xs text-zinc-500">
            記事を仕舞う棚（安定した分類軸）
          </p>

          <Button variant="outline" size="sm" className="mt-4 w-full justify-start">
            ＋新規シリーズ
          </Button>

          <div className="mt-3 flex flex-col gap-2">
            {series.map((s) => (
              <div
                key={s.name}
                className={
                  "flex items-center justify-between gap-2 rounded-lg p-2 " +
                  selectionClass(s.selected ?? false)
                }
              >
                <span className="truncate text-sm text-zinc-900">{s.name}</span>
                <Badge variant="secondary">{s.count}</Badge>
              </div>
            ))}

            <div className="mt-1 flex items-center justify-between gap-2 rounded-lg border border-dashed border-zinc-300 bg-zinc-100 p-2 text-zinc-500">
              <span className="truncate text-sm">🗂 未分類インボックス</span>
              <Badge variant="secondary">2</Badge>
            </div>
          </div>
        </section>

        <section className="flex-[1.3] overflow-y-auto border-r border-zinc-200 p-4">
          <h2 className="text-sm font-bold text-zinc-900">PANE 2 / 記事リスト</h2>
          <p className="mt-1 text-xs text-zinc-500">
            選んだシリーズ内の進捗一覧
          </p>

          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="mt-4"
          >
            <TabsList>
              <TabsTrigger value="all">全て</TabsTrigger>
              <TabsTrigger value="idea">ネタ</TabsTrigger>
              <TabsTrigger value="active">作業中</TabsTrigger>
              <TabsTrigger value="published">公開済</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="mt-3 flex flex-col gap-2">
            {visibleArticles.length === 0 ? (
              <p className="text-xs text-zinc-400">該当する記事がありません</p>
            ) : (
              visibleArticles.map((a) => (
                <div
                  key={a.id}
                  className={
                    "flex flex-col gap-1.5 rounded-lg p-2.5 " +
                    selectionClass(a.id === selectedArticleId)
                  }
                >
                  <span className="text-sm text-zinc-900">{a.title}</span>
                  <div className="flex items-center justify-between gap-2">
                    <SelectPrimitive.Root
                      value={a.status}
                      onValueChange={(v) =>
                        handleStatusChange(a.id, v as ArticleStatus)
                      }
                    >
                      <SelectPrimitive.Trigger asChild aria-label="ステータスを変更">
                        <button
                          type="button"
                          className="cursor-pointer appearance-none border-0 bg-transparent p-0 outline-none"
                        >
                          <Badge className={statusStyles[a.status].badge}>
                            {statusStyles[a.status].label}
                          </Badge>
                        </button>
                      </SelectPrimitive.Trigger>
                      <SelectContent>
                        <SelectItem value="idea">
                          {statusStyles.idea.label}
                        </SelectItem>
                        <SelectItem value="draft">
                          {statusStyles.draft.label}
                        </SelectItem>
                        <SelectItem value="active">
                          {statusStyles.active.label}
                        </SelectItem>
                        <SelectItem value="published">
                          {statusStyles.published.label}
                        </SelectItem>
                      </SelectContent>
                    </SelectPrimitive.Root>
                    <span className="text-xs text-zinc-500">
                      👁 {a.pv.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="flex-[1.6] overflow-y-auto border-r border-zinc-200 p-4">
          <h2 className="text-sm font-bold text-zinc-900">
            PANE 3 / 1記事の俯瞰 ★看板
          </h2>
          <p className="mt-1 text-xs text-zinc-500">
            今この記事はどこに、何が済んで何が残っているか
          </p>

          <div className="mt-4">
            <h3 className="text-sm font-semibold text-zinc-900">
              神武天皇は実在したのか
            </h3>
            <p className="text-xs text-zinc-500">建国の謎 / 第2話</p>
          </div>

          <div className="mt-4 flex gap-2">
            {stages.map((stage) => {
              const isSelected = stage.name === selectedStage;
              return (
                <div
                  key={stage.name}
                  onClick={() => setSelectedStage(stage.name)}
                  className={
                    "flex min-w-0 flex-1 flex-col gap-2 rounded-lg p-2 cursor-pointer hover:bg-slate-50 " +
                    selectionClass(isSelected)
                  }
                >
                  <span className="truncate text-xs font-medium text-zinc-900">
                    {stage.name}
                  </span>

                  <Badge variant={badgeVariantByStatus[stage.status]}>
                    {badgeLabelByStatus[stage.status]}
                  </Badge>

                  {stage.subProgress ? (
                    <span className="text-[10px] text-zinc-500">
                      {stage.subProgress}
                    </span>
                  ) : null}

                  {stage.note ? (
                    <p className="text-[10px] leading-snug text-zinc-500">
                      {stage.note}
                    </p>
                  ) : null}

                  <Button variant="ghost" size="xs" className="mt-auto self-start">
                    ⚡AI連携
                  </Button>
                </div>
              );
            })}
          </div>
        </section>

        <section className="flex-[1.3] overflow-y-auto p-4">
          <h2 className="text-sm font-bold text-zinc-900">
            PANE 4 / 1ステージの深掘り
          </h2>
          <p className="mt-1 text-xs text-zinc-500">
            PANE 3 で選んだステージを 1段深く（動的）
          </p>

          <div className="mt-4 flex items-baseline justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-zinc-900">
                {selectedStage}
              </h3>
              <p className="text-xs text-zinc-500">神武天皇は実在したのか</p>
            </div>
            {selectedStage === "図解作成" ? (
              <span className="text-xs text-zinc-500">1 / 3 完成</span>
            ) : null}
          </div>

          {selectedStage === "図解作成" ? (
            <>
              <div className="mt-3 flex flex-col gap-2">
                {diagrams.map((d) => (
                  <div
                    key={d.name}
                    className="flex items-center justify-between gap-2 rounded-lg border border-zinc-200 p-2.5"
                  >
                    <span className="truncate text-sm text-zinc-900">
                      {d.name}
                    </span>
                    <Badge variant={badgeVariantByStatus[d.status]}>
                      {diagramBadgeLabelByStatus[d.status]}
                    </Badge>
                  </div>
                ))}
              </div>

              <hr className="my-4 border-zinc-200" />

              <h4 className="text-xs font-semibold text-zinc-900">⚡AI提案</h4>
              <div className="mt-2 flex flex-col gap-2">
                {aiSuggestions.map((text) => (
                  <div
                    key={text}
                    className="rounded-lg border border-zinc-200 bg-zinc-50 p-2.5"
                  >
                    <p className="text-xs leading-snug text-zinc-600">{text}</p>
                    <Button variant="outline" size="sm" className="mt-2">
                      採用
                    </Button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="mt-3 flex flex-col gap-2 rounded-lg border border-zinc-200 p-2.5">
              <Badge variant={badgeVariantByStatus[selectedStageStatus]}>
                {diagramBadgeLabelByStatus[selectedStageStatus]}
              </Badge>
              <p className="text-xs text-zinc-600">
                このステージの詳細はここに表示されます
              </p>
              <p className="text-[10px] leading-snug text-zinc-500">
                （メモ）ここに「{selectedStage}」の作業メモが入ります
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
