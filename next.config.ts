import type { NextConfig } from 'next';

// A static export: `npm run build` writes plain files to out/. Works on Vercel or any static host.
const config: NextConfig = { output: 'export', trailingSlash: true, images: { unoptimized: true } };
export default config;
