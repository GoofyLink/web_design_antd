/**
 * @file 借助标签页 store 刷新当前页面内容。
 */
import { useRouter } from 'vue-router';

import { useTabbarStore } from '@vben/stores';

/** 提供绑定当前 router 的页面刷新入口。 */
export function useRefresh() {
  const router = useRouter();
  const tabbarStore = useTabbarStore();

  /** 委托标签页 store 执行当前路由刷新。 */
  async function refresh() {
    await tabbarStore.refresh(router);
  }

  return {
    refresh,
  };
}
