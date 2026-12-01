<script lang="ts" setup>
/**
 * @file 复用公共 Fallback 展示网络离线状态页。
 */
import { Fallback } from '@vben/common-ui';

defineOptions({ name: 'FallbackOfflineDemo' });
</script>

<template>
  <Fallback status="offline" />
</template>
