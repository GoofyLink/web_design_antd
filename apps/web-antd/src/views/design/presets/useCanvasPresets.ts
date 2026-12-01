/**
 * @file 维护推荐画布尺寸的有序列表，修改暂存本地后整体保存。
 */
import { computed, onMounted, ref, shallowRef } from 'vue';
import { useAccessStore } from '@vben/stores';
import { requestClient } from '#/api/request';
/** 推荐尺寸条目，width 与 height 使用像素；id 在重排时保持不变。 */
export interface CanvasPreset {
  id: string;
  name: string;
  category: string;
  width: number;
  height: number;
  enabled: boolean;
}
/**
 * 推荐画布尺寸按数组顺序展示，保存整个列表并携带 version 做并发检查。
 * 空列表是合法配置；删除预设不改变已创建作品的尺寸。
 */
export function useCanvasPresets() {
  const store = useAccessStore();
  const canWrite = computed(() => store.accessCodes.includes('canvas:write'));
  const items = ref<CanvasPreset[]>([]),
    version = shallowRef(0),
    busy = shallowRef(false),
    error = shallowRef(''),
    dirty = shallowRef(false);
  /** 刷新权限与整份配置，加载成功后清除未保存标记。 */
  async function load() {
    busy.value = true;
    error.value = '';
    try {
      // Permissions may have changed since login (for example after a migration).
      const codes = await requestClient.get<string[]>('/auth/codes');
      store.setAccessCodes(codes);
      const data = await requestClient.get<{
        items: CanvasPreset[];
        version: number;
      }>('/canvas-presets');
      items.value = data.items;
      version.value = data.version;
      dirty.value = false;
    } catch (e) {
      error.value = (e as Error).message;
    } finally {
      busy.value = false;
    }
  }
  /** 携带配置版本提交整个列表，成功后使用服务端返回的顺序与版本。 */
  async function save() {
    if (busy.value || !canWrite.value || !version.value) return false;
    busy.value = true;
    error.value = '';
    try {
      const data = await requestClient.put<{
        version: number;
        items: CanvasPreset[];
      }>('/canvas-presets', { version: version.value, items: items.value });
      version.value = data.version;
      items.value = data.items;
      dirty.value = false;
      return true;
    } catch (e) {
      error.value = (e as Error).message;
      return false;
    } finally {
      busy.value = false;
    }
  }
  /** 追加带唯一标识的默认海报尺寸，仅修改本地列表。 */
  function add() {
    items.value.push({
      id: crypto.randomUUID(),
      name: '新尺寸',
      category: '海报',
      width: 1080,
      height: 1440,
      enabled: true,
    });
    dirty.value = true;
  }
  /** 按相对位移重排条目，越界时不修改列表。 */
  function move(index: number, delta: number) {
    const next = index + delta;
    if (next < 0 || next >= items.value.length) return;
    const [item] = items.value.splice(index, 1);
    if (item) items.value.splice(next, 0, item);
    dirty.value = true;
  }
  /** 移除本地条目并标记待保存，不删除已存在的作品。 */
  function remove(index: number) {
    items.value.splice(index, 1);
    dirty.value = true;
  }
  onMounted(load);
  return {
    items,
    version,
    busy,
    error,
    dirty,
    canWrite,
    load,
    save,
    add,
    move,
    remove,
  };
}
