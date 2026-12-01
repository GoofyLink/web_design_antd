<script setup lang="ts">
/**
 * @file 导出事件页面入口，复用非审计模式的记录列表。
 */
import Records from './records.vue';
</script>
<template><Records :audit="false" /></template>
