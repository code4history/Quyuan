import { expect, test } from '@playwright/test';

// 取り込んだ Chuci の glTF の表示が、qy-viewer からも使えることを確かめる（表示の細部は Chuci の試験が見る）。
// 見本は、三角形 1 つを中に持つ .gltf（data: URL）。外へは何も取りに行かない。
const positions = Buffer.from(new Float32Array([-1, -1, 0, 1, -1, 0, 0, 1, 0]).buffer).toString('base64');
const triangle = {
  asset: { version: '2.0' },
  scene: 0,
  scenes: [{ nodes: [0] }],
  nodes: [{ mesh: 0 }],
  meshes: [{ primitives: [{ attributes: { POSITION: 0 } }] }],
  buffers: [{ byteLength: 36, uri: `data:application/octet-stream;base64,${positions}` }],
  bufferViews: [{ buffer: 0, byteLength: 36 }],
  accessors: [{ bufferView: 0, componentType: 5126, count: 3, type: 'VEC3', min: [-1, -1, 0], max: [1, 1, 0] }],
};
const dataUrl = (json: unknown) =>
  `data:model/gltf+json;base64,${Buffer.from(JSON.stringify(json)).toString('base64')}`;

test('qy-viewer が glTF を表示し、読めない圧縮は理由を出す', async ({ page }) => {
  const external: string[] = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (/^https?:$/.test(url.protocol) && url.hostname !== 'localhost') external.push(request.url());
  });
  await page.goto('/e2e-test.html');
  await page.waitForFunction(() => customElements.get('qy-viewer') !== undefined);
  external.length = 0;
  const open = (url: string) => page.evaluate(async (mediaUrl) => {
    let viewer = document.querySelector('#gltf-viewer') as any;
    if (!viewer) {
      viewer = document.createElement('qy-viewer');
      viewer.id = 'gltf-viewer';
      document.body.append(viewer);
      await viewer.updateComplete;
    }
    await viewer.open([{ url: mediaUrl, type: '3dmodel' }], 0, { loop: false });
  }, url);
  const viewer = page.locator('#gltf-viewer qy-viewer-inner');

  await open(dataUrl(triangle));
  await expect(viewer.locator('.renderer-host canvas')).toBeVisible({ timeout: 50_000 });
  await expect(viewer.locator('.spinner')).toBeHidden({ timeout: 50_000 });
  await expect(viewer.locator('.viewer-error')).toBeHidden();
  await page.keyboard.press('Escape');
  await expect(viewer.locator('.backdrop')).toBeHidden();

  await open(dataUrl({ ...triangle, extensionsUsed: ['KHR_draco_mesh_compression'] }));
  await expect(viewer.locator('.viewer-error')).toContainText('Draco', { timeout: 50_000 });
  expect(external, '外への通信').toEqual([]);
});
