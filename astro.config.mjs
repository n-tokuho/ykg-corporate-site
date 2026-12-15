// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

// 本番URLは未確定のため環境変数から受け取る。未設定の間はcanonicalを出力しない
const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

export default defineConfig({
  site: SITE_URL || undefined,
});
