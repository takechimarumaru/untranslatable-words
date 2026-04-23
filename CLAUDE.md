# CLAUDE.md — 翻訳できない言葉の単語帳 プロジェクト規約

Claude Code がこのプロジェクトで作業する際に**毎セッション最初に読む**ドキュメント。

**重要**: ビジュアル仕様は `DESIGN.md` を参照。本文書は技術的な規約・コマンド・ワークフローに絞る。

---

## WHAT — プロジェクト概要

### プロダクト
「翻訳できない言葉の単語帳」という Web アプリ。

- 日本語話者向け、多言語文化圏の「翻訳できない言葉」をカード形式でスワイプして読む
- 保存機能あり(マイ単語帳)、シェア機能あり
- 保存数・共有数は全ユーザー合計で表示(Supabase)
- 推薦アルゴリズムで寄せとセレンディピティのバランスをとる

詳細な企画意図・ビジュアルは `DESIGN.md` 参照。

### 技術スタック
- **Next.js 15 (App Router)**
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — アニメーション
- **Supabase** — データベース、保存/共有カウント
- **Vercel** — デプロイ
- **GitHub** — リポジトリ管理

### ディレクトリ構造
```
/
├── app/                    # Next.js App Router
│   ├── page.tsx            # ホーム(カード画面)
│   ├── saved/page.tsx      # マイ単語帳
│   ├── about/page.tsx      # About
│   ├── w/[id]/page.tsx     # 特定の語をディープリンクで開く
│   └── layout.tsx          # 共通レイアウト
├── components/             # コンポーネント
│   ├── Card/               # 単語カード(表裏、スワイプ)
│   ├── Window/             # Win95ウィンドウ枠
│   ├── Button/             # Win95ベベルボタン
│   ├── HudMarker/          # 四隅のHUDマーカー
│   └── ConsoleLog/         # 保存時のログ表示
├── lib/
│   ├── supabase.ts         # Supabaseクライアント
│   ├── session.ts          # 匿名セッションID管理
│   ├── storage.ts          # localStorage ラッパー
│   └── recommend.ts        # 推薦ロジック
├── data/
│   └── words.json          # 語データ(最終的に200語)
├── types/
│   └── index.ts            # Word型など
├── public/
├── DESIGN.md               # ビジュアル仕様(必読)
└── CLAUDE.md               # 本ドキュメント
```

---

## WHY — 設計判断の背景

### なぜ Next.js?
- Vercel デプロイが最も簡潔
- App Router の Server Component で初期ロード時に語データを読み込める
- SEO(ディープリンクの /w/[id] をクロール対象に)

### なぜ Supabase?
- 無料枠で当初十分
- リアルタイム機能は v1 では不要だが将来使えるよう選定
- 匿名利用前提、認証は入れない

### なぜ Framer Motion?
- HUD起動アニメ、保存ログのフェード、カード裏返しを軽量に記述
- `AnimatePresence` で要素の出入りアニメーションが楽
- CSS アニメだけで書くと保守しにくくなる

### なぜ Tailwind v4?
- DESIGN.md のCSS変数をそのまま `@theme` で定義できる
- Life Timer で慣れ親しんだ構成

---

## HOW — コマンド・ワークフロー

### 開発サーバ起動
```bash
npm run dev
```
http://localhost:3000 で確認。

### ビルド・本番確認
```bash
npm run build
npm run start
```
`npm run build` は型エラー・ESLint警告を全て検出する。PR前に必ず通すこと。

### テスト(v1では軽量運用)
- 単体テストは最小限(core ロジックのみ)
- E2E は入れない
- 動作確認は手動 + Vercel Preview Deployment

### Lint・整形
```bash
npm run lint
```
コミット前に必ず実行。

### デプロイ
- `main` ブランチへの push で自動的に Vercel 本番デプロイ
- その他ブランチへの push で Preview Deployment
- PR ごとにPreview URL が生成される(iPhone実機確認はそのURLを使う)

### ブランチ運用
- 作業は feature ブランチで(`feat/card-swipe`、`fix/ios-safari-viewport` など)
- main に直接 push しない
- PR を出して Yuki がマージする

---

## コーディング規約

### TypeScript
- `any` 使用禁止。型が不明な場合は `unknown` で受けて絞り込む
- `strict: true`(既定)
- 型定義は `types/index.ts` に集約、コンポーネント固有の型はそのコンポーネント内に定義
- Enum は使わず、Union Type + const object で代用
  ```ts
  export const CATEGORIES = ["emotion", "nature", "between_people", "living"] as const;
  export type Category = typeof CATEGORIES[number];
  ```

### React / Next.js
- Server Component をデフォルトで使用、必要な場所のみ `"use client"`
- データ取得は可能な限り Server Component で
- クライアント状態は最小限に(状態管理ライブラリは使わない、useState と Context で十分)

### スタイリング
- Tailwind CSS を基本とする
- `DESIGN.md` のCSS変数を `@theme` に定義し、`bg-[--card-bg]` のように参照
- 任意の値は極力避ける。どうしても必要な場合は `@theme` に追加する
- **font-weight は 400 と 500 のみ使用。600以上禁止**
- **border-radius は 0 を基本とする**(DESIGN.md参照)
- iOS Safari で不安定な CSS 禁止:
  - `backdrop-filter`
  - `mix-blend-mode`
  - `background-attachment: fixed`
  - `100vh` (必ず `100dvh` か `100svh` を使う)
  - `-webkit-` プレフィックスが必要な場合は必ずプレフィックスも書く
- ダーク/ライトモード対応は不要。本アプリは常に暗い紺ベース。

### フォント
- `next/font` ではなく、`<head>` に `<link>` で読み込む(Google Fonts の Noto Serif JP)
- Georgia, Courier New 等は Web セーフフォントとして直接 font-family に書く

### アニメーション
- Framer Motion を使用。CSS `@keyframes` は極力使わない(保守性のため)
- `prefers-reduced-motion: reduce` のユーザーには全アニメーションを無効化する
  ```tsx
  const prefersReducedMotion = useReducedMotion(); // Framer Motion が提供
  const duration = prefersReducedMotion ? 0 : 0.3;
  ```

### 命名
- コンポーネント: PascalCase(`CardFront.tsx`)
- フック: `useXxx` (`useSession.ts`)
- 関数・変数: camelCase
- 定数: SCREAMING_SNAKE_CASE
- ファイル名: コンポーネントは PascalCase、ユーティリティは camelCase

### インポート順
```ts
// 1. React / Next
import { useState } from "react";
import Link from "next/link";

// 2. サードパーティ
import { motion } from "framer-motion";

// 3. プロジェクト内(絶対パス、@/ で始まる)
import { Card } from "@/components/Card";
import type { Word } from "@/types";

// 4. 相対パス
import { localThing } from "./helpers";
```

---

## iOS Safari 対応(重要)

Yuki の FLIP はモバイル閲覧が主戦場。iPhone Safari で崩れないことが最優先。

### 既知の注意点
- `-webkit-` プレフィックスが必要な CSS プロパティには必ず両方書く
  - `mask-image` → `-webkit-mask-image` + `mask-image`
  - `user-select` → `-webkit-user-select` + `user-select`
- `100vh` はアドレスバー分の誤差が出る。常に `100dvh` を使う
- `position: fixed` + `transform` は iOS でレンダリング不具合の原因になりがち
- `background-attachment: fixed` は禁止
- タップハイライトを消す: `-webkit-tap-highlight-color: transparent`
- フォーム要素の拡大防止: input の `font-size` は 16px 以上

### テスト
- PR ごとに Vercel Preview Deployment の URL を iPhone 実機で開いて確認
- Safari キャッシュ対策: 変更が反映されない場合は履歴クリア(設定 > Safari > 履歴とWebサイトデータを消去)

---

## Supabase ルール

### 環境変数
```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```
Anon Key のみ使用。Service Role Key はフロントエンドに出さない。

### 匿名セッション
- ログインなし
- `crypto.randomUUID()` で生成した ID を `localStorage` に保存
- `lib/session.ts` 経由でのみアクセスする

### RLS(Row Level Security)
- `word_saves` `word_shares` ともに RLS 有効化
- 匿名ユーザーの INSERT/SELECT のみ許可、UPDATE/DELETE は本人の session_id のみ

### エラーハンドリング
- Supabase 接続エラー時は UI を壊さない
- カウント取得失敗時はカウント非表示(0 表示にしない、UI 自体を出さない)
- 保存失敗時はコンソールログを出さず、静かに失敗(ユーザーにエラー通知しない、UX を優先)

---

## アクセシビリティ

- `prefers-reduced-motion: reduce` 対応必須
- カード内のテキストは適切な aria ラベルで読み上げ可能に
- キーボード操作: 上下矢印、スペース、エンター対応
- カテゴリ色だけで情報を伝えない(必ず文字ラベル併記)

---

## Git / PR 運用

### コミットメッセージ
Conventional Commits 形式:
- `feat: add card flip animation`
- `fix: viewport height on iOS Safari`
- `chore: update dependencies`
- `style: adjust card padding`
- `refactor: extract session logic`

日本語でも可だが、一貫性を保つ。

### PR の粒度
- Round 1 つあたり 1 PR
- PR description に「何を実装したか」「どう動作確認するか」を書く
- PR には Preview URL を貼る(Vercel が自動でコメントするのでそれを確認)

---

## 進め方(Round 制)

Yuki はコードを書かない。Claude Code が全ての実装を行い、Yuki は Vercel Preview で確認してフィードバックする。

### Round の流れ
1. 別チャットで Yuki が Round の指示書を受け取る
2. Yuki が Claude Code Web に指示書を貼る
3. Claude Code が feature ブランチで実装、PR を作成
4. Vercel が Preview URL を生成
5. Yuki が iPhone で Preview を開いて確認
6. 問題があれば別チャットに戻って次 Round の調整を相談
7. OK なら Yuki が PR をマージ

### Round の予定
- Round 1: プロジェクト雛形 + 静的モックアップ(カード1枚、ダミーデータ、HUD、Win95枠)
- Round 2: カードめくり + スワイプ + 表裏トランジション
- Round 3: 200語データ投入 + カテゴリ色帯 + カタカナ読み対応
- Round 4: localStorage お気に入り + マイ単語帳画面 + Supabase セットアップ
- Round 5: 保存/共有のSupabase連携 + カウント表示
- Round 6: 推薦アルゴリズム簡易版(寄せ+セレンディピティ)
- Round 7: 起動時HUDアニメ + 保存時ログ + 背景循環(動的演出3種)
- Round 8: iOS Safari 対応徹底 + OGP + アクセシビリティ
- Round 9: About ページ + kosu-kuma 登場
- Round 10: 仕上げ、微調整

---

## 重要な制約(YOU MUST 守る)

1. **DESIGN.md のビジュアル仕様に厳密に従う**。勝手に色を変えたり、角丸を足したり、font-weight を上げたりしない。
2. **iOS Safari の既知の不安定 CSS を使わない**。`backdrop-filter` `mix-blend-mode` `background-attachment: fixed` `100vh` 禁止。
3. **font-weight は 400 / 500 のみ**。600以上は使わない。
4. **border-radius は 0 を基本**とする。必要な場合のみ DESIGN.md と相談。
5. **any 型禁止**。型が不明なら unknown。
6. **`--cyber-phosphor` などの CSS 変数を使う**、任意の色を直接書かない。
7. **PR 前に `npm run build` と `npm run lint` を通す**。
8. **Supabase の Service Role Key をクライアントに出さない**。
9. **絵文字を使わない**。アイコンが必要な場合は SVG または特殊記号(◁ ♡ ↗ 等)。
10. **保存数・共有数以外の社会的指標を UI に出さない**。閲覧数・順位・同時人数などは表示しない。

---

## 更新履歴

- 2026-04-21 v1.0 初版作成
