import { expect, test, type Page } from '@playwright/test';

// 狭い画面（390・360px）でも、地図のポップアップの中のスライダーの前後ボタンと点（n / N）が
// 画面と地図の中に見え、押せること

type Box = { x: number; y: number; width: number; height: number };

const inside = (inner: Box, outer: Box) =>
  inner.x >= outer.x - 1 &&
  inner.y >= outer.y - 1 &&
  inner.x + inner.width <= outer.x + outer.width + 1 &&
  inner.y + inner.height <= outer.y + outer.height + 1;

// renewal-demo は同じページのスライダーが 6 種類のメディアのサムネイル（3D・Gaussian を含む）を裏で作るので、
// CI のソフトウェア描画では手が塞がり、既定の 5 秒（playwright-ci の actionTimeout）では足りないことがある
const SLOW = 20_000;

async function checkControls(page: Page, popup: string, map: string, width: number) {
  const swiper = page.locator(`${popup} qy-swiper`).first();
  await expect(swiper).toBeVisible();
  await page.waitForTimeout(800); // autoPan の動きが終わるまで
  const screen = { x: 0, y: 0, width, height: page.viewportSize()!.height };
  const mapBox = (await page.locator(map).boundingBox({ timeout: SLOW }))!;
  for (const selector of ['#previous', '#next', '.cc-bar-indicator']) {
    const target = swiper.locator(selector);
    await expect(target, `${selector} is shown`).toBeVisible({ timeout: SLOW });
    const box = (await target.boundingBox({ timeout: SLOW }))!;
    expect(inside(box, screen), `${selector} ${JSON.stringify(box)} is on the screen`).toBe(true);
    expect(inside(box, mapBox), `${selector} ${JSON.stringify(box)} is inside the map`).toBe(true);
  }
  // 他の要素に覆われずに押せる（trial は押せるかだけを確かめる）
  await swiper.locator('#next').click({ trial: true, timeout: SLOW });
  await swiper.locator('#previous').click({ trial: true, timeout: SLOW });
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
        // おくまん地蔵尊（画像 3 枚）。地図の印を叩かず、デモの試験用の入口から開く。
        // MapLibre はこの試験の環境（ヘッドレスの chromium）では印の層が描かれず、queryRenderedFeatures が
        // 0 件で叩く場所が無い（2026-12-15 に確かめた）。3 つの地図で開き方を揃えるため、どれも入口から開く
        await page.evaluate(() => (window as unknown as { quyuanDemo: { openPopup(i: number): void } }).quyuanDemo.openPopup(4));
        await checkControls(page, popup, '#map', width);
      });
    }

    test('renewal demo', async ({ page }) => {
      test.setTimeout(120_000);
      await page.goto('/renewal-demo.html');
      await page.waitForFunction(() => 'renewalDemo' in window);
      await page.locator('#leaflet-map').scrollIntoViewIfNeeded();
      await page.locator('#leaflet-map .leaflet-marker-icon').click();
      await checkControls(page, '.leaflet-popup', '#leaflet-map', width);
      // ポップアップの枠そのものも地図の枠の中に収まる（地図の外へはみ出すと切れる）
      const wrapper = (await page.locator('#leaflet-map .leaflet-popup-content-wrapper').boundingBox({ timeout: SLOW }))!;
      const map = (await page.locator('#leaflet-map').boundingBox({ timeout: SLOW }))!;
      expect(inside(wrapper, map), `popup ${JSON.stringify(wrapper)} is inside the map ${JSON.stringify(map)}`).toBe(true);
    });
  });
}

// MapLibre のポップアップは、中で縦に送らずに最後の行まで見え、閉じるボタンも画面の中にある
for (const [width, height] of [[1280, 800], [390, 844], [360, 800], [844, 390]]) {
  test(`maplibre popup shows every line and its close button at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/maplibre.html');
    await page.waitForFunction(() => 'quyuanDemo' in window, undefined, { timeout: 30_000 });
    for (const index of [0, 3, 4]) {
      await page.evaluate((i) => {
        document.querySelectorAll('.maplibregl-popup').forEach((p) => p.remove());
        (window as unknown as { quyuanDemo: { openPopup(i: number): void } }).quyuanDemo.openPopup(i);
      }, index);
      await page.waitForTimeout(600); // easeTo（250ms）が終わるまで
      const r = await page.evaluate(() => {
        const c = document.querySelector('.maplibregl-popup-content') as HTMLElement;
        const b = c.getBoundingClientRect();
        const close = c.querySelector('.maplibregl-popup-close-button')!.getBoundingClientRect();
        const last = c.querySelector('.poi')?.lastElementChild?.getBoundingClientRect();
        return {
          overflow: c.scrollHeight - c.clientHeight,
          box: [b.left, b.top, b.right, b.bottom],
          close: [close.left, close.top, close.right, close.bottom],
          last: last ? [last.top, last.bottom] : null,
          screen: [innerWidth, innerHeight],
        };
      });
      const label = `poi ${index} ${JSON.stringify(r)}`;
      // 縦向き・横長の画面では中身が全部入る（横向きのスマートフォンは画面より高ければ中で送ってよい）
      if (height >= 600) expect(r.overflow, label).toBeLessThanOrEqual(1);
      expect(r.close[0] >= 0 && r.close[1] >= 0 && r.close[2] <= width && r.close[3] <= height, label).toBe(true);
      expect(r.box[0] >= 0 && r.box[1] >= 0 && r.box[2] <= width && r.box[3] <= height, label).toBe(true);
      if (r.last && height >= 600) expect(r.last[1] <= r.box[3], label).toBe(true);
    }
  });
}

// MapLibre の地点の印が描かれ、印を押すとポップアップが開く。
// maplibre-gl 6 は worker を相対 URL で読むので、vite が worker を束ねないと GeoJSON が読まれず、誤りも出さずに印が消える
test('maplibre draws the place markers and a click on one opens its popup', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/maplibre.html');
  await page.waitForFunction(() => 'quyuanDemo' in window, undefined, { timeout: 30_000 });
  type Demo = { quyuanDemo: { map: import('maplibre-gl').Map } };
  await page.waitForFunction(
    () => (window as unknown as Demo).quyuanDemo.map.queryRenderedFeatures({ layers: ['places'] }).length === 5,
    undefined,
    { timeout: SLOW },
  );
  const point = await page.evaluate(() => {
    const map = (window as unknown as Demo).quyuanDemo.map;
    const feature = map.queryRenderedFeatures({ layers: ['places'] })[0];
    const p = map.project((feature.geometry as GeoJSON.Point).coordinates as [number, number]);
    const rect = map.getCanvas().getBoundingClientRect();
    return { x: rect.left + p.x, y: rect.top + p.y };
  });
  await page.mouse.click(point.x, point.y);
  await expect(page.locator('.maplibregl-popup qy-swiper').first()).toBeVisible({ timeout: SLOW });
});
