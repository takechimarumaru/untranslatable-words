# DESIGN.md — 翻訳できない言葉の単語帳

このドキュメントは実装時に常に参照される最上位のビジュアル仕様書である。コード生成時に迷いが生じた場合は必ずこの文書に従うこと。

---

## 1. プロジェクト概要

### タイトル
**翻訳できない言葉の単語帳**

### 企画意図
「翻訳できない言葉」を集めた単語帳型のウェブアプリ。一語ずつカードをめくる形式で、自分の母語では一語で表現できない感覚に触れていく体験を作る。狙いは雑学コレクションではなく、「言語による世界認識の縛りをメタ認知するきっかけ」を作ること。

主なターゲットは日本語話者。各語に「日本語ではこう言うが、こうは含まない」という一文を必ず添える。これが企画の核。

### 世界観
オールドインターネット(Win95ウィンドウ) × 攻殻機動隊サイバー(控えめ、動的) × 古書(古紙・セリフ体) の三層融合。

設計原則:
- **中央は静謐**: 語そのもの、意味、日本語注釈。これらが主役。
- **周縁は精密**: HUD、等幅フォントのメタ情報、退色蛍光グリーン。
- **派手さはない**: 高彩度、太字、派手なアニメーションは全て排除。
- **気持ちいい違和感**: 素朴なレトロ基調の下に、未来的な精度が潜んでいる。

---

## 2. カラーパレット

実装時は CSS 変数として定義する。

### 背景レイヤー(デスクトップ)
| 変数名 | HEX | 役割 |
|---|---|---|
| `--bg-deep` | `#1A1D2E` | 最背面、深い紺 |
| `--bg-mid` | `#252844` | 中間、紫寄り |
| `--bg-accent` | `#2E2B44` | マゼンタ寄りの紺 |

この3色を60秒周期で超スローに循環させる(動的演出⑥)。

### ウィンドウ・UI(90s Windowsクロム)
| 変数名 | HEX | 役割 |
|---|---|---|
| `--window-bg` | `#C8C4B8` | ウィンドウ背景、ベージュ寄りグレー |
| `--window-highlight` | `#E8E4D8` | ベベルの明るい側(上・左) |
| `--window-border` | `#8A8578` | ベベルの暗い側(下・右) |
| `--titlebar-bg` | `#2E3B5E` | タイトルバー、退色した90s青 |
| `--titlebar-text` | `#F0E8D8` | タイトルバー上の文字 |

### カード(古紙)
| 変数名 | HEX | 役割 |
|---|---|---|
| `--card-bg` | `#F0E8D8` | 古紙オフホワイト |
| `--card-border` | `#8A8578` | カード縁の細線 |

### 文字色
| 変数名 | HEX | 役割 |
|---|---|---|
| `--text-primary` | `#2A2838` | カード上の本文、深い紺(純黒回避) |
| `--text-secondary` | `#6A6578` | 発音記号・言語名 |
| `--text-muted` | `#A8A498` | 補足・メタ情報 |

### カテゴリ色(4色)
| 変数名 | HEX | 役割 |
|---|---|---|
| `--cat-emotion` | `#C97BA8` | 感情・情緒(退色マゼンタ) |
| `--cat-nature` | `#7BB4C9` | 自然・時間(退色シアン) |
| `--cat-between-people` | `#D4A85A` | 人間関係(退色マスタード) |
| `--cat-living` | `#9BC9A8` | 生きる営み(退色セージ) |

### サイバー色
| 変数名 | HEX | 役割 |
|---|---|---|
| `--cyber-phosphor` | `#7BC9A8` | 退色蛍光グリーン、HUD・メタ情報 |
| `--cyber-cable` | `#C97B9B` | 退色ネオンピンク、強調用(稀使用) |

### アクセント
| 変数名 | HEX | 役割 |
|---|---|---|
| `--accent-soft` | `#D4C97B` | しおり・選択状態 |
| `--accent-error` | `#B84A3E` | エラー |

---

## 3. タイポグラフィ

### フォント
| 用途 | フォント(優先順) |
|---|---|
| 原語(ラテン文字) | Georgia, 'Times New Roman', serif |
| 原語(漢字・かな) | 'Noto Serif JP', serif |
| 等幅(メタ情報) | 'Courier New', 'Consolas', monospace |
| UI 文字(ボタン、タイトルバー) | 上記等幅を使用(90s Windows感を出す) |
| 日本語本文(意味・注釈) | 'Noto Serif JP', serif |

### フォントウェイト
- **400(regular)と 500(medium)のみ使用**
- 600以上は使わない
- 太字で強調しない

### サイズ目安(モバイル基準、実装時は rem で柔軟に)
| 要素 | サイズ |
|---|---|
| カード表の原語 | 44px 〜 48px |
| 裏面の原語(小) | 18px 〜 22px |
| カード表の発音IPA | 12px 〜 13px |
| カード表のカタカナ読み | 12px |
| 裏面の意味 | 13px 〜 14px |
| 裏面のjapanese_note | 12px 〜 13px |
| カード隅のメタ情報 | 8px 〜 10px |
| HUDコーナーマーカー関連 | 8px 〜 9px |
| ボタン文字 | 11px |
| タイトルバー文字 | 10px 〜 11px |

### レタースペーシング
- 発音記号(IPA): 1.5px(固定幅感を出す)
- タイトルバー等幅: 1px

---

## 4. レイアウト(モバイル優先、縦固定)

### 基準サイズ
- 375×667(iPhone SE/mini相当)〜 430×932(iPhone 15 Pro Max相当)
- Y方向は `100dvh` で親要素を確保(iOS Safariのアドレスバー対策で `100vh` は使わない)

### 画面構造(ホーム画面/カード画面)

縦方向に以下を積む:

- タイトルバー 高さ22px  Win95青 #2E3B5E
- メタ情報帯 高さ28px  左 N°042/200  右 CAT://emotion
- カード本体(古紙、画面幅85%、縦70%)
- ボタン3つ横並び 高さ56px  back / save / share
- 最下行 高さ14px  v0.1.0 · 00:42:17(時刻更新)

flipボタンは無い(カードタップで裏返すため)。

### タイトルバー詳細
- 左端: `untranslatable.exe`(等幅、#F0E8D8)
- 右端: 3つの Win95 ウィンドウボタン(`_` `□` `×`)、各13×12px、ベベル付き
- 機能:
  - `_` : タップしても反応しない(装飾)
  - `□` : タップしても反応しない(装飾)
  - `×` : タップで About 画面を開く(閉じるフリで開く、茶目っ気)

### メタ情報帯
- 左: `N°042 / 200`(現在の語の通し番号と全体数)
- 右: `CAT://emotion`(現在の語のカテゴリ)
- 色: `--cyber-phosphor`、opacity 0.7
- フォント: 等幅 9px

### カード本体(表面)
- 四隅にHUDコーナーマーカー(10×10px L字、線幅0.8px、--cyber-phosphor opacity 0.7)
- 左上「entry」等幅9px、右上 language_code 等幅9px
- 中央上: Saudade セリフ体 44〜48px
- 中央中: /sɐwˈðað(ɨ)/ 等幅12px、レタースペース 1.5px
- 中央中: サウダージ セリフ体12px
- 音波のSVG 極細線、退色蛍光グリーン opacity 0.5
- 中央下: ポルトガル語 セリフ体イタリック13px、--text-muted
- カテゴリ色帯(60×1.5px、--cat-emotion)
- 下端左: CAT://emotion 等幅8px、退色蛍光グリーン opacity 0.6
- 下端右: 39.4°N·8.2°W 等幅8px、退色蛍光グリーン opacity 0.6

### カード本体(裏面)
- 左上: Saudade セリフ18〜22px
- pt-PT · emotion 等幅10px opacity 0.7
- 区切り線(0.5px、--window-border opacity 0.5)
- meaning_short セリフ14px、行間 1.7
- ─ セリフ記号で区切り
- japanese_note セリフ13px、行間 1.8
  - 引用部は --text-secondary に色変え
- 下端メタは表面と同じ配置

### ボタン(下部3つ)
- flex 1、高さ40px、間隔8px
- Win95 ベベル: 上・左 1px --window-highlight、下・右 1px --window-border、背景 --window-bg
- タップ時: ベベル反転 + 0.98 scale
- 文字: 等幅 11px、--text-primary
- ◁ back / ♡ save / ↗ share
- 保存済みは save の色をカテゴリ色に変える or ♥ で塗りつぶし

### 最下行
v0.1.0 · 00:42:17 中央、等幅8px、--cyber-phosphor opacity 0.4。時刻は実時刻をリアルタイム更新。

---

## 5. 動的演出(v1で実装)

### ① 起動時 HUDアニメーション
- 初回表示時、カード四隅のHUDマーカーが左上→右上→右下→左下の順に0.1秒ずつ描画。全体で0.4秒
- タイトルバーの右に `// TARGET LOCK` が0.3秒表示→消える(通常は `// READY`)
- 実装: framer-motion の initial+animate で opacity 遷移

### ③ 保存時コンソールログ
- save ボタン押下時、画面最下部に `> save.entry("saudade") ... OK` を等幅8px 退色蛍光グリーンで0.8秒表示
- 保存解除時は `> remove.entry("saudade") ... OK`

### ⑥ 背景循環
- --bg-deep → --bg-mid → --bg-accent → --bg-deep を60秒周期で線形トランジション
- prefers-reduced-motion: reduce で停止

---

## 6. 操作仕様

### スワイプ
- 上: 次の語
- 下: 前の語
- 左右: 何もしない(誤操作防止)
- スワイプ判定: 60px以上で判定、それ以下はタップ扱い

### タップ
- カード本体タップ: 表裏反転
- ボタンタップ: 各ボタン機能
- それ以外の領域: 何もしない

### ボタン
- ◁ back: 前の語
- ♡ save: 保存/解除トグル
- ↗ share: Web Share API

### 共有テキスト
```
Saudade(サウダージ / ポルトガル語)

過ぎ去ったもの、もう会えない誰か、失われた可能性への甘く切ない憧憬。

翻訳できない言葉の単語帳
https://untranslatable.[domain]/w/saudade
```

共有URLは /w/{id} 形式のディープリンク。

---

## 7. 画面構成(v1で作る3画面)

### 7-1. ホーム(カード画面)
メイン画面。第4章で定義。

### 7-2. マイ単語帳
保存リスト。Round 4 で詳細詰める。
- 同じタイトルバー・背景
- 保存済みの語が縦並びリスト
- 各カードタップで該当ホームへジャンプ
- 保存ゼロ時: `no entries saved yet`

### 7-3. About
タイトルバーの × で遷移。
- 企画意図、kosu-kuma 紹介、Xリンク
- セリフ体日本語でエッセイ調

---

## 8. データスキーマ

### 語データ
```typescript
type Word = {
  id: string;
  word: string;
  word_display: string;
  pronunciation_ipa: string | null;
  pronunciation_ja: string;
  language: string;
  language_en: string;
  language_code: string;
  region: string;
  origin_country: string;
  origin_coords: [number, number];
  category: "emotion" | "nature" | "between_people" | "living";
  meaning_short: string;
  meaning_long: string;
  japanese_note: string;
  tags: string[];
};
```

### Supabase テーブル
- word_saves(id, word_id, session_id, created_at)、UNIQUE(word_id, session_id)
- word_shares(id, word_id, session_id, created_at)
- word_stats ビューで集計

---

## 9. 推薦アルゴリズム(v1スコープ)

- 寄せ 40% + セレンディピティ 40% + 人気 20%
- localStorage お気に入り履歴から特徴ベクトル
- Round 5 で実装、Round 1-4 はランダム
- セレンディピティは未接触大陸・カテゴリを優先、ラベル非表示

---

## 10. 世界観の細部

| 要素 | 意味 |
|---|---|
| Win95ウィンドウ | 素朴な時代の記憶 |
| 古紙カード | 文化の堆積 |
| HUDサイバー要素 | 現代デジタル意識の観察者視点 |
| 退色蛍光グリーン | CRT、懐かしさと未来の交差 |
| 紺の超スロー循環 | 時間の揺らぎ |

### 避けるもの
- 鮮やかな原色、太字強調、派手なアニメ
- 絵文字
- iOS Safari で不安定な CSS(backdrop-filter、mix-blend-mode、background-attachment: fixed)
- 100vh(必ず 100dvh)
- 角丸(基本 0)
- グロー、ブラー、シャドウ(Win95ベベル1px線のみ)
- font-weight 600以上

### 許可するもの
- 極細線(0.5px〜1px)
- 退色色(saturation 40-50%)
- 等幅の情報ノイズ
- セリフ体の主役感
- 古紙オフホワイト

---

## 11. レスポンシブ

### モバイル(縦固定、〜767px)
第4章適用。横向き不要。

### デスクトップ(768px以上)
中央にモバイル相当のウィンドウ、最大幅420px。サイドHUDはv2。v1はモバイルと同じ中央表示。

---

## 12. アクセシビリティ

- prefers-reduced-motion: reduce で背景循環・HUDアニメ停止
- カード内テキストは aria で読み上げ可
- キーボード: 上下矢印・スペース・エンター対応
- カテゴリ色だけで情報を伝えない(ラベル併記)

---

## 13. 変更履歴

- 2026-04-23 v1.0 初版
