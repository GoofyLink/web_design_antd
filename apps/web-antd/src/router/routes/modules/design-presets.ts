/**
 * @file 推荐画布尺寸与编辑器能力配置菜单。
 */
import type { RouteRecordRaw } from 'vue-router';
const routes: RouteRecordRaw[] = [
  {
    name: 'DesignEditorSettings',
    path: '/design-editor-settings',
    component: () => import('#/views/design/editor/index.vue'),
    meta: {
      title: '前台编辑器配置',
      icon: 'lucide:sliders-horizontal',
      order: 3,
    },
  },
  {
    name: 'DesignCanvasPresets',
    path: '/design-canvas-presets',
    component: () => import('#/views/design/presets/index.vue'),
    meta: { title: '画布推荐尺寸', icon: 'lucide:layout-template', order: 3 },
  },
];
export default routes;
