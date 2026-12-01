<script lang="ts" setup>
/**
 * @file 复用公共 Fallback 展示服务错误状态页。
 */
import { Fallback } from '@vben/common-ui';

defineOptions({ name: 'Fallback500Demo' });
</script>

<template>
  <Fallback status="500" />
</template>
