/**
 * @file 内部用户列表与账户操作；权限标志供界面使用，接口仍由服务端鉴权。
 */
import { computed, onMounted, ref } from 'vue';
import { useAccessStore } from '@vben/stores';
import { requestClient } from '#/api/request';

/** 内部用户的列表及基础详情字段，不含密码和管理员角色。 */
export interface DesignUser {
  id: string;
  username: string;
  nickname: string;
  status: 'active' | 'disabled';
}
/**
 * 内部用户管理：资料编辑、密码重置、账户启停分别使用独立权限。
 * 不把账号创建权限视为修改密码权限；刷新列表时丢弃过期请求响应。
 */
export function useDesignUsers() {
  const access = useAccessStore();
  const canCreate = computed(() => access.accessCodes.includes('user:create'));
  const canEdit = computed(() => access.accessCodes.includes('user:update'));
  const canPassword = computed(() =>
    access.accessCodes.includes('user:password'),
  );
  const canStatus = computed(() => access.accessCodes.includes('user:status'));
  const items = ref<DesignUser[]>([]),
    total = ref(0),
    page = ref(1),
    keyword = ref(''),
    status = ref('');
  const loading = ref(false),
    error = ref('');
  let generation = 0;
  /** 读取用户分页，使用递增请求编号避免旧响应覆盖新筛选结果。 */
  async function load() {
    const current = ++generation;
    loading.value = true;
    error.value = '';
    try {
      const result = await requestClient.get<{
        items: DesignUser[];
        total: number;
      }>('/users', {
        params: {
          page: page.value,
          pageSize: 20,
          keyword: keyword.value,
          status: status.value,
        },
      });
      if (current === generation) {
        items.value = result.items;
        total.value = result.total;
      }
    } catch (e) {
      if (current === generation)
        error.value = (e as Error).message || '用户列表加载失败';
    } finally {
      if (current === generation) loading.value = false;
    }
  }
  /** 创建前台内部账号，成功后回到第一页刷新。 */
  async function create(data: {
    username: string;
    password: string;
    nickname: string;
  }) {
    await requestClient.post('/users', data);
    page.value = 1;
    await load();
  }
  /** 按当前状态切换账户启停，并重新获取列表。 */
  async function setStatus(item: DesignUser) {
    await requestClient.request(`/users/${item.id}/status`, {
      method: 'PATCH',
      data: { status: item.status === 'active' ? 'disabled' : 'active' },
    });
    await load();
  }
  /** 修改账号与姓名，成功后刷新列表。 */
  async function updateUser(
    id: string,
    data: { username: string; nickname: string },
  ) {
    await requestClient.request(`/users/${id}`, { method: 'PATCH', data });
    await load();
  }
  /** 提交新密码；会话撤销策略由服务端执行，客户端不保存密码。 */
  async function resetPassword(id: string, newPassword: string) {
    await requestClient.put(`/users/${id}/password`, { newPassword });
  }
  onMounted(load);
  return {
    canEdit,
    canPassword,
    updateUser,
    resetPassword,
    canCreate,
    canStatus,
    items,
    total,
    page,
    keyword,
    status,
    loading,
    error,
    load,
    create,
    setStatus,
  };
}
