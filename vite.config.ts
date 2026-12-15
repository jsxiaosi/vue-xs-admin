/// <reference types="vitest" />

import { defineConfig } from 'vite';

import { createViteBuild } from './build/vite/build.ts';
import { createViteCSS } from './build/vite/css.ts';
import { createViteOptimizeDeps } from './build/vite/optimizeDeps.ts';
import { createVitePlugins } from './build/vite/plugin/index.ts';
import { createViteResolve } from './build/vite/resolve.ts';
import { createViteServer } from './build/vite/server.ts';

// https://vitejs.dev/config/
export default defineConfig(configEnv => {
  const { mode, command } = configEnv;
  // const root = process.cwd();

  // const env = loadEnv(mode, root);

  const isBuild = command === 'build';

  return {
    base: '/vue-xs-admin/',
    // 设为 false 可以避免 Vite 清屏而错过在终端中打印某些关键信息。命令行模式下请通过 --clearScreen false 设置。
    clearScreen: true,
    logLevel: 'info',
    oxc: {},
    // 解析配置
    resolve: createViteResolve(mode, import.meta.dirname),
    // 插件配置
    plugins: createVitePlugins(isBuild, configEnv),
    // 服务配置
    server: createViteServer(),
    // 打包配置
    build: {
      ...createViteBuild(),
      rolldownOptions: {},
    },
    // 依赖优化配置
    optimizeDeps: createViteOptimizeDeps(),
    // css预处理配置
    css: createViteCSS(),
  };
});
