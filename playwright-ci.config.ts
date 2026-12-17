import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  // e2e は全件流す（手元で約 1 分。ビューア・スライダー・地図のポップアップの振る舞いを CI でも確かめる）
  fullyParallel: true,
  forbidOnly: true,
  retries: 1,  // 外部の地図タイル・YouTube・3D データの読み込みの揺れに 1 回だけ備える
  workers: 1,
  reporter: 'list',  // シンプルなレポーター
  timeout: 60000,  // 3D の開閉 30 回などは 15 秒では足りない
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'off',  // トレースを無効化（高速化）
    screenshot: 'only-on-failure',
    video: 'off',  // ビデオを無効化（高速化）
    actionTimeout: 5000,  // アクションタイムアウトを5秒に
  },
  // CI環境ではChromiumのみを使用（高速化のため）
  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        headless: true  // CI環境では常にヘッドレス
      },
    },
  ],
  webServer: {
    command: 'node_modules/.bin/vite --port 5173',
    port: 5173,
    reuseExistingServer: true,
    timeout: 30000,  // サーバー起動タイムアウト
  },
});