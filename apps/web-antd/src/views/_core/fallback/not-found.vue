<script lang="ts" setup>
/**
 * @file 复用公共 Fallback 展示页面不存在状态页。
 */
import { Fallback } from '@vben/common-ui';

defineOptions({ name: 'Fallback404Demo' });
</script>

<template>
  <Fallback status="404" />
</template>
