<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
# プロジェクト固有のルール（このリポジトリ）

## このプロジェクトは何か
AI-Driven School 月次課題。日本史ブログ「我輩ブログ」の運営ワークスペースの **画面の見た目** を作る。
4ペイン構成。左→右で「安定→動的」「ざっくり→くわしく」と情報が一方向に細かくなる。
- PANE1 シリーズ（記事を仕舞う棚・安定した分類軸）
- PANE2 記事リスト（選んだシリーズ内の進捗一覧。タブで 全て/ネタ/作業中/公開済 を絞り込み）
- PANE3 1記事の俯瞰（6ステージ進捗：ネタ→構成案→下書き→図解作成→公開→反響分析）
- PANE4 1ステージの深掘り（PANE3で選んだステージを動的に表示）

## 今月のスコープ（最重要・これ以上やらない）
- ゴールは「画面の見た目」だけ。**データ保存・本物のAI連携・PV取得・Gmail/Drive取り込みは対象外**（4ヶ月目の範囲）。
- Mock内の「⚡AI連携」「PV数」「プレビュー領域」は **機能させない**。見た目だけ用意する。
- 操作（シリーズ選択・記事選択・タブ絞り込み・ステージ選択）は **サンプルデータ直書き＋React state** で表現する。永続化はしない。

## 技術スタック
- Next.js 16 / TypeScript / Tailwind CSS v4 / shadcn/ui / lucide-react / npm / App Router
- 新しいUI部品は **shadcn/ui から追加**する（自作しない）。Tailwind は v4 の @import 方式。
- 設定は `next.config.ts`。Next.js 16 の仕様（params/searchParams の Promise 化など）は知識で断定せず一次ソースを確認。

## 作業の作法
- 一度に大きく書かず、小さく作って都度確認できる単位で進める。
- 勝手にスコープを広げない（保存機能・API連携・分析ロジックを足さない）。
- 既存ファイルを壊さない。大きな変更前は影響範囲を説明する。