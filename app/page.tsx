export default function Home() {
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
        </section>

        <section className="flex-[1.3] overflow-y-auto border-r border-zinc-200 p-4">
          <h2 className="text-sm font-bold text-zinc-900">PANE 2 / 記事リスト</h2>
          <p className="mt-1 text-xs text-zinc-500">
            選んだシリーズ内の進捗一覧
          </p>
        </section>

        <section className="flex-[1.6] overflow-y-auto border-r border-zinc-200 p-4">
          <h2 className="text-sm font-bold text-zinc-900">
            PANE 3 / 1記事の俯瞰 ★看板
          </h2>
          <p className="mt-1 text-xs text-zinc-500">
            今この記事はどこに、何が済んで何が残っているか
          </p>
        </section>

        <section className="flex-[1.3] overflow-y-auto p-4">
          <h2 className="text-sm font-bold text-zinc-900">
            PANE 4 / 1ステージの深掘り
          </h2>
          <p className="mt-1 text-xs text-zinc-500">
            PANE 3 で選んだステージを 1段深く（動的）
          </p>
        </section>
      </div>
    </div>
  );
}
