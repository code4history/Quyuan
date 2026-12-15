import { expect, test, type Page } from '@playwright/test';

// 狭い画面（390・360px）でも、地図のポップアップの中のスライダーの前後ボタンと点（n / N）が
// 画面と地図の中に見え、押せること

type Box = { x: number; y: number; width: number; height: number };

const inside = (inner: Box, outer: Box) =>
  inner.x >= outer.x - 1 &&
  inner.y >= outer.y - 1 &&
  inner.x + inner.width <= outer.x + outer.width + 1 &&
  inner.y + inner.height <= outer.y + outer.height + 1;

async function checkControls(page: Page, popup: string, map: string, width: number) {
  const swiper = page.locator(`${popup} qy-swiper`).first();
  await expect(swiper).toBeVisible();
  await page.waitForTimeout(800); // autoPan の動きが終わるまで
  const screen = { x: 0, y: 0, width, height: page.viewportSize()!.height };
  const mapBox = (await page.locator(map).boundingBox())!;
  for (const selector of ['#previous', '#next', '.cc-bar-indicator']) {
    const target = swiper.locator(selector);
    await expect(target, `${selector} is shown`).toBeVisible();
    const box = (await target.boundingBox())!;
    expect(inside(box, screen), `${selector} ${JSON.stringify(box)} is on the screen`).toBe(true);
    expect(inside(box, mapBox), `${selector} ${JSON.stringify(box)} is inside the map`).toBe(true);
  }
  // 他の要素に覆われずに押せる（trial は押せるかだけを確かめる）
  await swiper.locator('#next').click({ trial: true, timeout: 3000 });
  await swiper.locator('#previous').click({ trial: true, timeout: 3000 });
}

for (const width of [390, 360]) {
  test.describe(`popup controls fit at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 } });

    for (const [page_, popup] of [
      ['leaflet', '.leaflet-popup'],
      ['openlayers', '.ol-popup'],
      ['maplibre', '.maplibregl-popup'],
    ] as const) {
      test(page_, async ({ page }) => {
        await page.goto(`/${page_}.html`);
        await page.waitForFunction(() => 'quyuanDemo' in window, undefined, { timeout: 30_000 });
        // おくまん地蔵尊（画像 3 枚）
        await page.evaluate(() => (window as unknown as { quyuanDemo: { openPopup(i: number): void } }).quyuanDemo.openPopup(4));
        await checkControls(page, popup, '#map', width);
      });
    }

    test('renewal demo', async ({ page }) => {
      await page.goto('/renewal-demo.html');
      await page.waitForFunction(() => 'renewalDemo' in window);
      await page.locator('#leaflet-map').scrollIntoViewIfNeeded();
      await page.locator('#leaflet-map .leaflet-marker-icon').click();
      await checkControls(page, '.leaflet-popup', '#leaflet-map', width);
    });
  });
}
