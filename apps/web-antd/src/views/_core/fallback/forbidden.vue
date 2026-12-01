<script lang="ts" setup>
/**
 * @file 复用公共 Fallback 展示无权限状态页。
 */
import { Fallback } from '@vben/common-ui';

defineOptions({ name: 'Fallback403Demo' });
</script>

<template>
  <Fallback status="403" />
</template>
