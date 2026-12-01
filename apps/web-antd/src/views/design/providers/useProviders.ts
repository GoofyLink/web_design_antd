/**
 * @file 管理图片及渲染服务的配置与编辑弹窗，不执行厂商连接测试。
 */
import { computed, onMounted, ref, shallowRef } from 'vue';
import { useAccessStore } from '@vben/stores';
import { requestClient } from '#/api/request';
/** 服务配置的脱敏读模型；hasKey 表示存在密钥，version 用于更新校验。 */
export interface ImageProvider {
  id: string;
  name: string;
  kind: 'image' | 'renderer';
  endpoint: string;
  model: string;
  hasKey: boolean;
  status: 'active' | 'disabled';
  version: number;
}
/** 服务编辑输入；空 apiKey 保留已有密钥，clearKey 表示主动清除。 */
export interface ProviderForm {
  name: string;
  endpoint: string;
  model: string;
  apiKey: string;
  clearKey: boolean;
  status: 'active' | 'disabled';
}
/**
 * 管理图片模型或导出渲染服务配置，不直接调用厂商服务。
 * 列表只返回 hasKey，密钥不会回显；修改密钥与主动清除使用独立表单字段。
 */
export function useProviders(kind: 'image' | 'renderer' = 'image') {
  const access = useAccessStore();
  const canWrite = computed(() =>
    access.accessCodes.includes('provider:write'),
  );
  const rows = ref<ImageProvider[]>([]),
    loading = shallowRef(false),
    saving = shallowRef(false),
    error = shallowRef('');
  const open = shallowRef(false),
    editing = shallowRef<ImageProvider>();
  /** 读取服务配置后按当前 kind 筛选；无写权限时不发请求。 */
  async function load() {
    if (!canWrite.value) return;
    loading.value = true;
    error.value = '';
    try {
      rows.value = (
        await requestClient.get<ImageProvider[]>('/providers')
      ).filter((p) => p.kind === kind);
    } catch (e) {
      error.value = (e as Error).message;
    } finally {
      loading.value = false;
    }
  }
  /** 选择待编辑服务；未传入服务时打开新增表单。 */
  function edit(provider?: ImageProvider) {
    error.value = '';
    editing.value = provider;
    open.value = true;
  }
  /** 提交配置及当前版本，成功后关闭弹窗并刷新；失败保留编辑状态。 */
  async function save(form: ProviderForm) {
    if (saving.value || !canWrite.value) return;
    saving.value = true;
    error.value = '';
    try {
      const body = {
        ...form,
        name: form.name.trim(),
        endpoint: form.endpoint.trim(),
        model: form.model.trim(),
        kind,
        version: editing.value?.version || 0,
      };
      if (editing.value)
        await requestClient.put('/providers/' + editing.value.id, body);
      else await requestClient.post('/providers', body);
      open.value = false;
      editing.value = undefined;
      await load();
    } catch (e) {
      error.value = (e as Error).message;
    } finally {
      saving.value = false;
    }
  }
  onMounted(load);
  return {
    canWrite,
    rows,
    loading,
    saving,
    error,
    open,
    editing,
    load,
    edit,
    save,
  };
}
