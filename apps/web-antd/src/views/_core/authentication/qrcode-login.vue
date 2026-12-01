<script lang="ts" setup>
/**
 * @file 上游备用认证页面展示；当前管理员登录入口未开放此方式，不能视为已接入内部账户接口。
 */
import { AuthenticationQrCodeLogin } from '@vben/common-ui';
import { LOGIN_PATH } from '@vben/constants';

defineOptions({ name: 'QrCodeLogin' });
</script>

<template>
  <AuthenticationQrCodeLogin :login-path="LOGIN_PATH" />
</template>
