import type { ConfigEnv, PluginOption } from 'vite';
// tailwindcss
import tailwindcss from '@tailwindcss/vite';
// import VueMacros from 'unplugin-vue-macros/vite';
import { DevTools } from '@vitejs/devtools';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
// 检查插件状态
import Inspect from 'vite-plugin-inspect';
// 自定义插件 问候语，打包检测用时、大小
import viteBuildOuteInfo from './buildOuteInfo.ts';
// 压缩
import { configCompressPlugin } from './compress.ts';
// element
import { configAutoElementStylePlugin } from './element.ts';
// vue-i18n
import { configVueI18nPlugin } from './i18n.ts';
// 图片压缩
import { configImageminPlugin } from './imagemin.ts';
// mock
import { configMockPlugin } from './mock.ts';
// pwd
import { configPwaPlugin } from './pwa.ts';
// 按需加载样式配置
import { configStylePlugin } from './style.ts';
// svg配置
import { configSvgPlugin } from './svg.ts';
// 性能分析工具
import { configVisualizerPlugin } from './visualizer.ts';

// eslint
// import { configEsLinterPlugin } from './eslinter'

export function createVitePlugins(_isBuild = false, configEnv: ConfigEnv) {
  const vitePlugins: PluginOption[] = [
    // vue({
    //   reactivityTransform: true,
    // }),
  ];

  vitePlugins.push(
    vue(),
    vueJsx(), // 如果需要
  );

  vitePlugins.push(configStylePlugin());

  vitePlugins.push(configSvgPlugin());

  vitePlugins.push(configCompressPlugin('gzip', true));

  vitePlugins.push(configMockPlugin());

  vitePlugins.push(configPwaPlugin());

  vitePlugins.push(configVisualizerPlugin());

  vitePlugins.push(configImageminPlugin());

  vitePlugins.push(viteBuildOuteInfo());

  vitePlugins.push(configVueI18nPlugin());

  if (configEnv.mode !== 'test') vitePlugins.push(Inspect());

  vitePlugins.push(configAutoElementStylePlugin());

  vitePlugins.push(tailwindcss());

  vitePlugins.push(DevTools());

  // 使用此插件会导致vite启动变慢 100ms左右
  // vitePlugins.push(configEsLinterPlugin(configEnv))

  return vitePlugins;
}
