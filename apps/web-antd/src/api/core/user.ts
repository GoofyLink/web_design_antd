/**
 * @file 读取当前管理员资料，并指定内部用户管理为登录后的默认首页。
 */
import type { UserInfo } from '@vben/types';

import { requestClient } from '#/api/request';

/**
 * 获取用户信息
 */
export async function getUserInfoApi() {
  const user = await requestClient.get<UserInfo>('/user/info');
  return { ...user, homePath: '/design-users' };
}
