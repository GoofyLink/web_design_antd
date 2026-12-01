<script setup lang="ts">
/**
 * @file 滤镜、布局与 AI 画布建议配置表单，离开或重新加载前处理未保存修改。
 */
import { onBeforeRouteLeave } from 'vue-router';
import { Page } from '@vben/common-ui';
import {
  Alert,
  Button,
  Card,
  CheckboxGroup,
  Input,
  Modal,
  Select,
  Space,
} from 'ant-design-vue';
import { useEditorSettings } from './useEditorSettings';
const { data, busy, error, dirty, canWrite, load, save } = useEditorSettings();
const filters = [
  ['fresh', '清新'],
  ['vivid', '鲜明'],
  ['soft', '柔和'],
  ['peach', '蜜桃'],
  ['warm', '暖阳'],
  ['film', '胶片'],
  ['cinema', '电影'],
  ['retro', '复古'],
  ['mono', '黑白'],
  ['silver', '银盐'],
  ['matte', '雾灰'],
].map(([value, label]) => ({ value: value!, label: label! }));
const layouts = [
  ['polaroid', '留白纪念'],
  ['magazine', '杂志封面'],
  ['card', '品牌卡片'],
  ['warm-card', '暖色日记'],
].map(([value, label]) => ({ value: value!, label: label! }));
const layoutOptions = [
  { label: '宣传海报', value: 'poster' },
  { label: '展示卡片', value: 'card' },
  { label: '介绍长图', value: 'detail' },
];
/** 等待管理员确认是否放弃本地配置修改。 */
function confirmDiscard() {
  return new Promise<boolean>((resolve) =>
    Modal.confirm({
      title: '放弃未保存的配置？',
      onOk: () => resolve(true),
      onCancel: () => resolve(false),
    }),
  );
}
/** 有未保存修改时先确认，再重新读取服务端配置。 */
async function reload() {
  if (!dirty.value || (await confirmDiscard())) await load();
}
onBeforeRouteLeave(
  async () => !busy.value && (!dirty.value || (await confirmDiscard())),
);
</script>
<template>
  <Page
    title="前台编辑器配置"
    description="管理单图编辑器的预设展示和 AI 画布快捷描述。停用预设不会改变已有作品；不调用外部 AI。"
  >
    <Space direction="vertical" style="width: 100%" :size="16">
      <Alert v-if="error" :message="error" type="error" show-icon />
      <Space
        ><Button :loading="busy" @click="reload">重新加载</Button
        ><Button
          type="primary"
          :disabled="!canWrite || !dirty || busy"
          @click="save"
          >保存配置</Button
        ><span>{{ dirty ? '未保存' : '已保存' }}</span></Space
      >
      <template v-if="data.version">
        <Card title="停用的图片滤镜"
          ><p class="mb-4">勾选后不在前台列表中展示，原图始终保留。</p>
          <CheckboxGroup
            v-model:value="data.disabledFilters"
            :options="filters"
            :disabled="busy || !canWrite"
        /></Card>
        <Card title="停用的图片排版"
          ><p class="mb-4">原图排版始终保留，可随时恢复未套用模板的状态。</p>
          <CheckboxGroup
            v-model:value="data.disabledLayouts"
            :options="layouts"
            :disabled="busy || !canWrite"
        /></Card>
        <Card title="AI 画布快捷描述">
          <p class="mb-4">
            按列表顺序展示。可以全部删除；用户仍可自行输入描述。
          </p>
          <Space direction="vertical" style="width: 100%" :size="16">
            <Card
              v-for="(item, index) in data.suggestions"
              :key="index"
              size="small"
              :title="`快捷描述 ${index + 1}`"
            >
              <Space direction="vertical" style="width: 100%">
                <Input
                  v-model:value="item.title"
                  aria-label="快捷描述标题"
                  placeholder="标题"
                  :maxlength="40"
                  :disabled="busy || !canWrite"
                />
                <Input.TextArea
                  v-model:value="item.prompt"
                  aria-label="快捷描述内容"
                  placeholder="描述内容"
                  :maxlength="500"
                  :rows="3"
                  :disabled="busy || !canWrite"
                />
                <Space
                  ><Select
                    v-model:value="item.layout"
                    aria-label="版式"
                    :options="layoutOptions"
                    style="width: 150px"
                    :disabled="busy || !canWrite"
                  /><Button
                    danger
                    :disabled="busy || !canWrite"
                    @click="data.suggestions.splice(index, 1)"
                    >删除</Button
                  ><Button
                    :disabled="index === 0 || busy || !canWrite"
                    @click="
                      data.suggestions.splice(
                        index - 1,
                        0,
                        ...data.suggestions.splice(index, 1),
                      )
                    "
                    >上移</Button
                  ></Space
                >
              </Space>
            </Card>
            <Button
              :disabled="busy || !canWrite || data.suggestions.length >= 20"
              @click="
                data.suggestions.push({
                  title: '新快捷描述',
                  prompt: '',
                  layout: 'poster',
                })
              "
              >添加快捷描述</Button
            >
          </Space>
        </Card>
      </template>
    </Space>
  </Page>
</template>
