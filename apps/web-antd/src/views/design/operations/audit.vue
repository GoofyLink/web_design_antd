<script setup lang="ts">
/**
 * @file 审计日志页面入口，复用审计模式的记录列表。
 */
import Records from './records.vue';
</script>
<template><Records :audit="true" /></template>
