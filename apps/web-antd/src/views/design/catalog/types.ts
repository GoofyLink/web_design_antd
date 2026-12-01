/**
 * @file 分类、模板草稿、发布内容和历史修订的接口契约。
 */
/** 模板分类的名称、排序权重和启停状态。 */
export interface Category {
  id: string;
  name: string;
  sort: number;
  status: string;
}
/** 模板内容快照；宽高为像素，文档结构与 engine/schemaVersion 配套。 */
export interface TemplateContent {
  title: string;
  categoryId: string;
  tags: string[];
  width: number;
  height: number;
  cover: string;
  coverAssetId?: string;
  engine: string;
  engineVersion: string;
  schemaVersion: number;
  document: Record<string, any>;
}
/** 模板当前状态及并发版本；草稿与已发布内容分别保存。 */
export interface Template {
  id: string;
  status: string;
  version: number;
  draft: TemplateContent;
  published?: TemplateContent;
  updatedAt: string;
}
/** 模板历史修订；列表可省略 content，查看详情时读取完整内容。 */
export interface Revision {
  id: string;
  version: number;
  createdAt: string;
  content?: TemplateContent;
}
