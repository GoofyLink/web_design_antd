/**
 * @file 管理员登录、退出与刷新会话接口；刷新请求携带 Cookie，避免再次进入业务客户端刷新拦截。
 */
import { baseRequestClient, requestClient } from '#/api/request';

export namespace AuthApi {
  /** 登录接口参数 */
  export interface LoginParams {
    password?: string;
    username?: string;
  }

  /** 登录接口返回值 */
  export interface LoginResult {
    accessToken: string;
  }

  /** 基础客户端返回的原始 HTTP 响应结构，data 内包含业务响应。 */
  export interface RefreshTokenResult {
    data: { code: number; data: LoginResult; message: string };
    status: number;
  }
}

/**
 * 登录
 */
export async function loginApi(data: AuthApi.LoginParams) {
  return requestClient.post<AuthApi.LoginResult>('/auth/login', {
    username: data.username,
    password: data.password,
  });
}

/**
 * 刷新accessToken
 */
export async function refreshTokenApi() {
  const response = await baseRequestClient.post<AuthApi.RefreshTokenResult>(
    '/auth/refresh',
    undefined,
    {
      withCredentials: true,
    },
  );
  const payload = response.data;
  if (payload.code !== 0 || !payload.data?.accessToken) {
    throw new Error(payload.message || '登录会话刷新失败');
  }
  return payload.data;
}

/**
 * 退出登录
 */
export async function logoutApi() {
  return baseRequestClient.post('/auth/logout', undefined, {
    withCredentials: true,
  });
}

/**
 * 获取用户权限码
 */
export async function getAccessCodesApi() {
  return requestClient.get<string[]>('/auth/codes');
}
