/**
 * @file 维护编辑器能力配置、保存快照和版本，供前台读取。
 */
import { computed, onMounted, ref } from 'vue';
import { useAccessStore } from '@vben/stores';
import { requestClient } from '#/api/request';
/** 滤镜与布局禁用名单及 AI 画布建议文案；建议本身不触发生图。 */
export interface EditorSettings {
  version: number;
  disabledFilters: string[];
  disabledLayouts: string[];
  suggestions: { title: string; prompt: string; layout: string }[];
}
/**
 * 管理编辑器配置的读取、脏状态和版本化保存。
 * version=0 表示尚未加载；保存冲突保留表单内容，由管理员决定是否重新加载。
 * canWrite 控制按钮，真正的权限判断和审计由服务端执行。
 */
export function useEditorSettings() {
  const access = useAccessStore();
  const canWrite = computed(() => access.accessCodes.includes('canvas:write'));
  const data = ref<EditorSettings>({
    version: 0,
    disabledFilters: [],
    disabledLayouts: [],
    suggestions: [],
  });
  const busy = ref(false),
    error = ref(''),
    saved = ref('');
  const dirty = computed(
    () => !!data.value.version && JSON.stringify(data.value) !== saved.value,
  );
  /** 刷新权限码及编辑器配置，并把结果记录为未修改快照。 */
  async function load() {
    if (busy.value) return;
    busy.value = true;
    error.value = '';
    try {
      access.setAccessCodes(await requestClient.get<string[]>('/auth/codes'));
      data.value = await requestClient.get<EditorSettings>('/editor-settings');
      saved.value = JSON.stringify(data.value);
    } catch (e) {
      error.value = (e as Error).message;
    } finally {
      busy.value = false;
    }
  }
  /** 携带版本保存配置；成功才替换快照，冲突或失败保留本地修改。 */
  async function save() {
    if (busy.value || !canWrite.value || !data.value.version) return;
    busy.value = true;
    error.value = '';
    try {
      data.value = await requestClient.put<EditorSettings>(
        '/editor-settings',
        data.value,
      );
      saved.value = JSON.stringify(data.value);
    } catch (e) {
      error.value = (e as Error).message;
    } finally {
      busy.value = false;
    }
  }
  onMounted(load);
  return { data, busy, error, dirty, canWrite, load, save };
}
