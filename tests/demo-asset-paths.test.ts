import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

// デモは /Quyuan/ のような下の階層にも置く。Vite は独自要素の属性（image-url など）の道を書き換えないので、
// 「/assets/…」と書くと、手元の開発用サーバー（最上位に置く）では動くのに、公開したページでだけ 404 になる
const root = resolve(__dirname, '..');
const pages = readdirSync(root).filter((name) => name.endsWith('.html'));

describe('demo pages use relative asset paths', () => {
  it('finds the demo pages', () => {
    expect(pages).toContain('renewal-demo.html');
  });

  it.each(pages)('%s has no root-absolute asset path', (name) => {
    const html = readFileSync(resolve(root, name), 'utf8');
    expect(html.match(/["'(`]\/assets\/[^"')`]*/g) ?? []).toEqual([]);
  });
});
