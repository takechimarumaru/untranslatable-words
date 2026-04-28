# CLAUDE.md — 翻訳できない言葉の単語帳 プロジェクト規約

Claude Code がこのプロジェクトで作業する際に**毎セッション最初に読む**ドキュメント。

**重要**: ビジュアル仕様は `DESIGN.md` を参照。本文書は技術的な規約・コマンド・ワークフローに絞る。

**v2 更新**: v1 の Win95 × 攻殻 路線は廃止。v2 では究極ミニマル × TikTok 縦スワイプ × 強アルゴリズム の方向で再設計。詳細は DESIGN.md v2 参照。

---

## WHAT — プロジェクト概要

### プロダクト
「翻訳できない言葉の単語帳」という Web アプリ。

- 日本語話者向け、多言語文化圏の「翻訳できない言葉」を**縦スワイプフィード**形式で読む
- TikTok / Reels 風の操作感、詩集のような静謐な見た目
- 保存機能あり、共有機能あり
- 保存数・共有数は全ユーザー合計で集計(Supabase)
- 滞在時間も追跡してアルゴリズムが学習する
- 推薦アルゴリズムで寄せとセレンディピティのバランスを取る

詳細な企画意図・ビジュアルは `DESIGN.md` 参照。

### 技術スタック(v1 と同じ)
- **Next.js 16 (App Router)**(create-next-app で 16.2.4 が選ばれた、これで進める)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — アニメーション、スワイプジェスチャー
- **Supabase** — データベース、保存/共有/閲覧カウント
- **Vercel** — デプロイ
- **GitHub** — リポジトリ管理

### ディレクトリ構造
```
/
├── app/                    # Next.js App Router
│   ├── page.tsx            # ホーム(スワイプフィード)
│   ├── saved/page.tsx      # マイ単語帳
│   ├── about/page.tsx      # About
│   ├── ranking/page.tsx    # ランキング (v1 では coming soon 表示)
│   ├── w/[id]/page.tsx     # ディープリンクで特定の語を開く
│   └── layout.tsx          # 共通レイアウト
├── components/             # コンポーネント
│   ├── WordCard/           # 1枚の単語カード(表/詳細)
│   ├── SwipeFeed/          # スワイプフィードのコンテナ
│   ├── ActionIcons/        # ♡ ↗ アイコン群
│   ├── Menu/               # ハンバーガーメニュー、メニューシート
│   └── BackgroundGradient/ # カテゴリ色のラジアルグラデーション
├── lib/
│   ├── supabase.ts
│   ├── session.ts
│   ├── storage.ts          # localStorage(保存履歴ローカルキャッシュ)
│   ├── recommend.ts        # 推薦ロジック
│   ├── tracking.ts         # 閲覧時間トラッキング
│   └── analytics.ts        # 特徴ベクトル計算
├── data/
│   └── words.json
├── types/
│   └── index.ts
├── public/
├── DESIGN.md
└── CLAUDE.md
```

---

## WHY — 設計判断の背景

### なぜ Next.js?
- Vercel デプロイが最も簡潔
- App Router の Server Component で初期ロード時に語データを読み込める
- SEO(ディープリンク `/w/[id]` をクロール対象に)

### なぜ Supabase?
- 無料枠で当初十分
- リアルタイム機能は v1 では限定使用、将来拡張可
- 匿名利用前提、認証は入れない

### なぜ Framer Motion?
- スワイプジェスチャー(`drag` / `useMotionValue`)が強力
- TikTok 風のスワイプ体験を素直に実装できる
- `AnimatePresence` で要素の出入りアニメーションが楽

### なぜ Tailwind v4?
- DESIGN.md の CSS 変数をそのまま `@theme` で定義できる
- 開発速度

---

## HOW — コマンド・ワークフロー

### 開発サーバ起動
```bash
npm run dev
```

### ビルド・本番確認
```bash
npm run build
npm run start
```
PR 前に必ず通すこと。

### Lint
```bash
npm run lint
```
コミット前に必ず実行。

### デプロイ
- `main` への push で本番デプロイ
- 他ブランチ push で Preview Deployment
- PR ごとに Preview URL 自動生成

### ブランチ運用
- 作業は feature ブランチで(`feat/round-1.5-minimal-fee`、`fix/swipe-bug` など)
- main に直接 push しない
- PR 作成、Yuki がマージ

---

## コーディング規約

### TypeScript
- `any` 禁止。不明型は `unknown`
- `strict: true`
- 型定義は `types/index.ts` 集約
- Enum は使わず Union Type + const object

```ts
export const CATEGORIES = ["emotion", "nature", "between_people", "living"] as const;
export type Category = typeof CATEGORIES[number];
```

### React / Next.js
- Server Component デフォルト、必要箇所のみ `"use client"`
- データ取得は可能な限り Server Component で
- クライアント状態管理は最小、useState + Context のみ(Redux 等不要)

### スタイリング
- Tailwind CSS 基本
- DESIGN.md の CSS 変数を `@theme` で定義し、`bg-[--bg-base]` のように参照
- 任意の値は極力避ける、必要なら `@theme` に追加
- **font-weight は 400 のみ**(500 以上禁止)
- **border-radius は 0 基本**(モバイル枠の擬似デバイス枠など実装上必要なケース除き)
- iOS Safari で不安定な CSS 禁止:
  - `backdrop-filter`
  - `mix-blend-mode`
  - `background-attachment: fixed`
  - `100vh`(必ず `100dvh` か `100svh`)
  - `filter: blur()`(背景ぼかしも禁止)
- ダーク/ライトモード対応は不要、常に漆黒

### フォント
- `next/font` ではなく、`<head>` に `<link>` で Google Fonts(Noto Serif JP)
- Georgia, Courier New は Web セーフフォント、CSS に直接 font-family

### アニメーション
- Framer Motion を使用
- CSS `@keyframes` は最小限(背景の呼吸アニメ程度)
- `prefers-reduced-motion: reduce` を respect
  ```tsx
  const prefersReducedMotion = useReducedMotion();
  const duration = prefersReducedMotion ? 0 : 0.35;
  ```

### スワイプジェスチャー
- Framer Motion の `motion.div` + `drag` プロパティ
- `dragConstraints` で範囲制限
- `onDragEnd` でスワイプ判定(60px 以上 + 一定速度)
- 横スワイプは `dragDirectionLock` または手動で無効化

### 命名
- コンポーネント: PascalCase(`WordCard.tsx`)
- フック: `useXxx`
- 関数・変数: camelCase
- 定数: SCREAMING_SNAKE_CASE
- ファイル名: コンポーネント=PascalCase、ユーティリティ=camelCase

### インポート順
```ts
// 1. React / Next
import { useState } from "react";
import Link from "next/link";

// 2. サードパーティ
import { motion } from "framer-motion";

// 3. プロジェクト内(@/ 絶対パス)
import { WordCard } from "@/components/WordCard";
import type { Word } from "@/types";

// 4. 相対パス
import { localThing } from "./helpers";
```

---

## iOS Safari 対応(重要)

主戦場はモバイル。iPhone Safari で崩れないことが最優先。

### 既知の注意点
- `-webkit-` プレフィックスが必要な CSS は両方書く
- `100vh` 禁止、`100dvh` または `100svh` 使用
- `position: fixed` + `transform` の組み合わせは慎重に
- タップハイライト消去: `-webkit-tap-highlight-color: transparent`
- フォーム要素拡大防止: input の `font-size` は 16px 以上(本プロジェクトでは入力欄なし、影響なし)
- スワイプジェスチャーで縦スクロールバウンス対策: `overscroll-behavior: none`

### スワイプフィードの注意
- ブラウザのオーバースクロールでスワイプが誤動作しないように `touch-action: pan-y` 適切に設定
- iOS Safari の慣性スクロールと Framer Motion のドラッグが衝突する可能性あり、テスト必須

### テスト
- PR ごとに Vercel Preview を iPhone 実機で確認
- Safari キャッシュ対策: 履歴クリア手順を Yuki に伝達

---

## Supabase ルール

### 環境変数
```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```
Anon Key のみ使用。Service Role Key はクライアントに出さない。

### 匿名セッション
- ログインなし
- `crypto.randomUUID()` で生成 ID を `localStorage` に保存
- `lib/session.ts` 経由でのみアクセス
- リクエストヘッダー `X-Session-Id` で送信(RLS 用)

### RLS
- `word_saves`、`word_shares`、`word_views` 全て RLS 有効
- 匿名 INSERT/SELECT は許可、UPDATE/DELETE は本人の session_id のみ

### エラーハンドリング
- Supabase 接続エラー時に UI を壊さない
- カウント取得失敗時はカウント非表示(0 表示しない、UI 自体出さない)
- 保存失敗時は静かに失敗(ユーザーにエラー出さない)

### 滞在時間トラッキング
- 各語が画面中央に表示された瞬間に `viewed_at` を記録
- 次の語にスワイプした瞬間に `duration_ms` を計算して `word_views` に INSERT
- バッチング: 10件貯まったらまとめて送信(API コール削減)
- 失敗時は localStorage にキューしておいて再送

---

## 重要な制約(YOU MUST 守る)

1. **DESIGN.md のビジュアル仕様に厳密に従う**。色を変えたり、border-radius を足したり、font-weight を上げたりしない。
2. **iOS Safari の不安定 CSS 禁止**: `backdrop-filter`、`mix-blend-mode`、`background-attachment: fixed`、`100vh`、`filter: blur()`。
3. **font-weight は 400 のみ**。
4. **border-radius は 0 を基本**。
5. **any 型禁止**。型不明なら `unknown`。
6. **CSS 変数を使う**、任意の色を直接書かない。
7. **PR 前に `npm run build` と `npm run lint` を通す**。
8. **Supabase Service Role Key をクライアントに出さない**。
9. **絵文字を使わない**。SVG または特殊記号(♡ ↗ ─ など)。
10. **保存数・共有数以外の社会的指標を UI に出さない**。閲覧数・順位・同時人数などはランキング画面でのみ。フィードには出さない。
11. **アルゴリズムの動作をユーザーに説明しない**。「あなたへ」「遠い世界から」などのラベル禁止。

---

## v1 から v2 への移行

### 廃止する v1 のコード/コンセプト
- `components/Window/`(ウィンドウ枠)
- `components/HudMarker/`(HUD コーナーマーカー)
- `components/ConsoleLog/`(コンソールログ)
- `components/Button/Win95Button.tsx`(Win95 ベベルボタン)
- v1 の DESIGN.md の Win95 / 攻殻 / 古書 の世界観すべて

### v2 で新規作成
- `components/SwipeFeed/`(縦スワイプフィード)
- `components/WordCard/`(単語カード、表/詳細の2状態)
- `components/ActionIcons/`(♡ ↗ ピンクアイコン)
- `components/BackgroundGradient/`(カテゴリ色グラデーション)
- `components/Menu/`(ハンバーガーメニュー)
- `lib/tracking.ts`(滞在時間追跡)
- `lib/analytics.ts`(特徴ベクトル)
- `lib/recommend.ts`(本格的な推薦)

### v1 の DB スキーマは流用、追加のみ
- `word_views` テーブルを追加(滞在時間トラッキング)

### Round の進め方(v2 計画)

- Round 1.5: 静的モックアップ(スワイプ無し、1語表示、ジェスチャー無し)
- Round 2: 縦スワイプ実装、複数語のフィード、Framer Motion ドラッグ
- Round 3: タップで詳細表示、200語データ投入
- Round 4: 保存機能、マイ単語帳、Supabase 連携
- Round 5: 滞在時間トラッキング、word_views テーブル
- Round 6: 推薦アルゴリズム本実装(寄せ + セレンディピティ + 人気)
- Round 7: ランキング画面、共有機能、OGP
- Round 8: iOS 実機調整、アクセシビリティ
- Round 9: kosu-kuma 登場、About ページ
- Round 10: 仕上げ

---

## 更新履歴

- 2026-04-23 v1.0 初版(Win95 路線)
- 2026-04-28 v2.0 完全刷新(究極ミニマル × TikTok 縦スワイプ × 強アルゴリズム)
