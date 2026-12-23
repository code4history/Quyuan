import { defineConfig, normalizePath } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';
import { readFileSync } from 'fs';

const packageJson = JSON.parse(readFileSync('./package.json', 'utf-8'));
const isPackageBuild = process.env.BUILD_MODE === 'package';

// Plugin to remove .ts extensions from imports
const removeTsExtensions = () => {
  return {
    name: 'remove-ts-extensions',
    transform(code, id) {
      if (id.endsWith('.ts') || id.endsWith('.tsx')) {
        // Replace imports with .ts extensions
        return code.replace(
          /from\s+['"](\.\/[^'"]+)\.ts['"]/g,
          'from "$1"'
        );
      }
      return code;
    }
  };
};

// テンプレートの部分の module か。Nunjucks の本体（commonjs の包みを含む）と src/template.ts・
// src/utils/qy-template-extractor.ts。commonjs の共通の helper（\0commonjsHelpers.js）は入れない
// （表示部品の側も使うので、ここへ入れると表示部品の chunk がこの chunk を読み込む）
const TEMPLATE_SOURCES = [
  resolve(__dirname, 'src/template.ts'),
  resolve(__dirname, 'src/utils/qy-template-extractor.ts')
].map(normalizePath);
const templateEngineChunk = (id: string): string | undefined => {
  const file = normalizePath(id.replace(/^\0/, '').split('?')[0]);
  if (TEMPLATE_SOURCES.includes(file)) return 'template-engine';
  if (/[\\/]node_modules[\\/](?:\.pnpm[\\/][^\\/]+[\\/]node_modules[\\/])?nunjucks[\\/]/.test(file)) return 'template-engine';
  return undefined;
};

export default defineConfig({
  base: './',
  build: isPackageBuild ? {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      // 形式は rollupOptions.output の配列で決める（ES と UMD）
      name: 'Quyuan',  // UMD global variable name
      fileName: (format) => {
        const baseName = 'quyuan';  // C4H naming convention (no prefix)
        switch (format) {
          case 'es':
            return `${baseName}.js`;
          case 'umd':
            return `${baseName}.umd.js`;
          default:
            return `${baseName}.js`;
        }
      }
    },
    rollupOptions: {
      external: ['lit'],
      // ES と UMD を分けて書く（lib.formats の代わり）。ES だけテンプレートの部分を別の chunk にする
      output: [
        {
          format: 'es',
          exports: 'named',
          globals: {
            lit: 'lit'
          },
          // テンプレートの部分（Nunjucks と、それを守る関所の関数）を template-engine-*.js にまとめる。
          // package.json の sideEffects はこの chunk を副作用なしと宣言するので、表示部品だけを使う
          // 側（import("@c4h/quyuan") で qy-swiper などを登録するだけ）の bundler はこの chunk ごと落とせる。
          // 同じ chunk に表示部品があると、Nunjucks の読み込みの呼び出しが副作用として残り、
          // 関所の関数だけが落ちたエンジンが利用者の配布物に入る
          manualChunks: templateEngineChunk
        },
        {
          format: 'umd',
          name: 'Quyuan',  // UMD global variable name
          exports: 'named',
          globals: {
            lit: 'lit'
          }
        }
      ]
    },
    copyPublicDir: false  // Prevent public assets from contaminating dist
  } : {
    outDir: 'dist-demo',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        leaflet: resolve(__dirname, 'leaflet.html'),
        openlayers: resolve(__dirname, 'openlayers.html'),
        maplibre: resolve(__dirname, 'maplibre.html'),
        'test-media': resolve(__dirname, 'test-media.html'),
        'e2e-test': resolve(__dirname, 'e2e-test.html'),
        'renewal-demo': resolve(__dirname, 'renewal-demo.html')
      },
      output: {
        entryFileNames: 'assets/[name].[hash].js',
        chunkFileNames: 'assets/[name].[hash].js',
        assetFileNames: 'assets/[name].[hash][extname]'
      }
    }
  },
  plugins: [
    removeTsExtensions(),
    ...(isPackageBuild ? [dts({
      outDir: 'dist',
      exclude: ['tests', 'node_modules', 'demo', '**/*.test.ts'],
      rollupTypes: false,  // Avoid type definition merging errors
      skipDiagnostics: true,
      tsconfigPath: './tsconfig.json',
      logLevel: 'silent',
      insertTypesEntry: true,
      staticImport: true,
      beforeWriteFile: (filePath, content) => {
        // Remove .ts extensions from imports in d.ts files
        const fixedContent = content
          .replace(/from ['"](\.[^'"]+)\.ts['"]/g, 'from "$1"')
          .replace(/import\(["'](\.[^'"]+)\.ts["']\)/g, 'import("$1")');
        return {
          filePath,
          content: fixedContent
        };
      }
    })] : [])
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src')
    }
  },
  define: {
    'import.meta.env.APP_VERSION': JSON.stringify(packageJson.version)
  }
});