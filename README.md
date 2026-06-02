# cloudflare_demo

Cloudflare Workers 上で動作する、Hono を使ったシンプルな TypeScript API デモです。

## 概要

このプロジェクトは、Cloudflare Workers と Hono を使った最小構成の API サンプルです。ローカル開発からデプロイまでを素早く試せるように構成されています。

## 使用技術

- Cloudflare Workers
- Hono
- TypeScript
- Wrangler

## 主なエンドポイント

- `GET /`  
  テキストレスポンスを返します。

- `GET /api/hello`  
  JSON 形式でメッセージを返します。

- `GET /api/users/:id`  
  パスパラメータ `id` を受け取り、ユーザー情報のサンプル JSON を返します。

## セットアップ

### 1. 依存関係をインストール

```bash
npm install
```

### 2. ローカル開発を開始

```bash
npm run dev
```

### 3. デプロイ

```bash
npm run deploy
```

## プロジェクト構成

```text
.
├── src/
│   └── index.ts
├── package.json
├── tsconfig.json
└── wrangler.toml
```

## 補足

- エントリーポイントは `src/index.ts` です。
- Cloudflare Workers の設定は `wrangler.toml` に記述されています。

## ライセンス

ライセンスは未設定です。必要に応じて追記してください。
