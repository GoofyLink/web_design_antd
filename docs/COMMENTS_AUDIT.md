# 管理后台注释检查清单

检查日期：2026-12-01。项目：`E:/go/vue-vben-admin-main`。基线：`f17ed4be92731121de49b01c6484502ef51b5fdc`。

## 范围与结果

全仓清点 1597 个已跟踪代码和样式文件。为 118 个文件补充模块职责说明，新增 210 处具名函数、方法或类型的 JSDoc。当前 `apps/web-antd/src` 的 93 个非生成代码模块均已补充职责，其余 25 个文件为共享权限、请求、状态和 hooks。

`views/design` 的 118 个扫描到的具名函数、方法与类型均有 JSDoc；匿名回调不计入。简单赋值、getter、模板标签不要求逐行注释。本清单不宣称上游整个 monorepo 的每个局部函数都有注释。

依据项目 [CODE_STYLE.md](../CODE_STYLE.md) 的公开契约和复杂逻辑注释规则，保留上游来源与已有准确说明，不因注释任务改变组件结构或业务逻辑。

## 已核对的关键契约

- 管理端响应成功码为 0，令牌刷新使用基础客户端和 Cookie，避免递归进入刷新管线。前端权限显示不等于服务端授权。
- 用户密码按 UTF-8 字节校验；资料修改、密码重置和启停有独立操作。管理员账户与前台内部用户分开管理。
- 尺寸与编辑器配置整份保存并携带版本；本地新增、删除和排序不立即写服务器。
- 模板草稿、发布快照与修订分开；Fabric 编辑使用临时素材地址，提交前还原素材引用。
- 服务配置表单不回显密钥，不表示已经测试连接或接通 AI 生图。
- 专题输入为本地时间，提交转 UTC ISO；统计的日导出字段按 UTC 分组。
- 上游演示的固定指标、安全绑定文案和空提交入口已标注为示例，避免当成真实业务接口。

## 验证

- `npm run format:check`：通过，检查 1520 个格式工具匹配文件。
- `npm run typecheck --workspace=@vben/web-antd`：通过。
- `npm run build --workspace=@vben/web-antd`：通过。
- `git diff --check`：通过。
- 对 1597 个已跟踪源码逐一比较：TS/JS 去掉注释后的打印结果一致，Vue 脚本同样比较并核对模板、样式及自定义块，样式文件剥离注释后比较；全部一致。
- 本轮无功能改动，未新增测试或宣称执行浏览器功能回归。构建产物不纳入本次提交范围，尚未提交或推送 GitHub。

## 补充文件

| 文件 | 职责 | 新增具名声明注释 |
| --- | --- | ---: |
| `apps/web-antd/src/views/design/useDesignList.ts` | 管理端列表公共状态：统一读取权限、分页、错误和操作后的刷新。 | 4 |
| `apps/web-antd/src/views/design/users/useDesignUsers.ts` | 内部用户列表与账户操作；权限标志供界面使用，接口仍由服务端鉴权。 | 6 |
| `apps/web-antd/src/views/design/providers/useProviders.ts` | 管理图片及渲染服务的配置与编辑弹窗，不执行厂商连接测试。 | 5 |
| `apps/web-antd/src/views/design/editor/useEditorSettings.ts` | 维护编辑器能力配置、保存快照和版本，供前台读取。 | 3 |
| `apps/web-antd/src/views/design/presets/useCanvasPresets.ts` | 维护推荐画布尺寸的有序列表，修改暂存本地后整体保存。 | 6 |
| `apps/web-antd/src/views/design/catalog/types.ts` | 分类、模板草稿、发布内容和历史修订的接口契约。 | 4 |
| `apps/web-antd/src/views/design/assets/index.vue` | 公共素材管理：上传授权说明、查看引用及预览，确认后请求启停或删除。 | 6 |
| `apps/web-antd/src/views/design/catalog/TemplateCanvas.vue` | Fabric 模板草稿编辑器：解析素材引用，编辑图层后向父表单回传文档。 | 16 |
| `apps/web-antd/src/views/design/catalog/TemplateForm.vue` | 模板元数据与内容草稿表单：支持画布编辑、封面上传及 JSON 导入。 | 6 |
| `apps/web-antd/src/views/design/catalog/TemplatePreview.vue` | 模板只读预览：临时解析图片与字体素材，卸载时释放画布和 Blob URL。 | 1 |
| `apps/web-antd/src/views/design/catalog/categories.vue` | 模板分类维护，写操作通过公共列表状态提交并刷新。 | 3 |
| `apps/web-antd/src/views/design/catalog/templates.vue` | 模板管理：区分草稿保存、发布下架和历史修订预览。 | 6 |
| `apps/web-antd/src/views/design/security/admins.vue` | 后台管理员管理：创建账号、分配角色及启停账户，与前台用户分开维护。 | 5 |
| `apps/web-antd/src/views/design/security/roles.vue` | 角色与权限码分配，支持本地名称筛选及角色增删改。 | 4 |
| `apps/web-antd/src/views/design/operations/TopicForm.vue` | 运营专题表单：选择已发布模板、排列展示顺序并配置有效时间。 | 6 |
| `apps/web-antd/src/views/design/operations/topics.vue` | 专题列表、详情和版本化更新；发布状态在专题表单中维护。 | 4 |
| `apps/web-antd/src/views/design/operations/statistics.vue` | 内部运营指标：按选定天数查询统计，日导出数据采用服务端 UTC 分组。 | 2 |
| `apps/web-antd/src/views/design/operations/jobs.vue` | 后台任务监控：查询详情与执行记录，受权限约束地取消或重试。 | 5 |
| `apps/web-antd/src/views/design/operations/records.vue` | 复用审计日志与导出事件列表，根据 audit 选择接口、权限和列。 | 0 |
| `apps/web-antd/src/views/design/operations/exports.vue` | 导出事件页面入口，复用非审计模式的记录列表。 | 0 |
| `apps/web-antd/src/views/design/operations/audit.vue` | 审计日志页面入口，复用审计模式的记录列表。 | 0 |
| `apps/web-antd/src/views/design/editor/index.vue` | 滤镜、布局与 AI 画布建议配置表单，离开或重新加载前处理未保存修改。 | 2 |
| `apps/web-antd/src/views/design/presets/index.vue` | 推荐画布尺寸表格，提供本地编辑、排序、删除及整体保存入口。 | 3 |
| `apps/web-antd/src/views/design/providers/index.vue` | 图片或渲染服务配置列表，通过 kind 复用配置表单与保存流程。 | 0 |
| `apps/web-antd/src/views/design/providers/renderer.vue` | 渲染服务配置入口，将服务列表限定为 renderer 类型。 | 0 |
| `apps/web-antd/src/views/design/providers/ProviderModal.vue` | 服务配置表单：密钥不回显，关闭时清除新输入的密钥。 | 2 |
| `apps/web-antd/src/views/design/users/UserCreateModal.vue` | 内部前台账户创建弹窗，通过父页面传入的 create 方法提交。 | 2 |
| `apps/web-antd/src/views/design/users/UserManageModal.vue` | 内部用户资料修改及密码重置表单，两种模式调用独立操作。 | 1 |
| `apps/web-antd/src/views/design/users/UserDetailModal.vue` | 内部用户只读详情弹窗，加载失败可重试。 | 1 |
| `apps/web-antd/src/views/design/users/UserQuotaModal.vue` | 内部任务总额度管理；最低额度不得低于已预留与已消耗之和。 | 3 |
| `apps/web-antd/src/views/design/users/UserFilters.vue` | 用户筛选表单：通过 v-model 同步条件，搜索和重置交由父页面执行。 | 0 |
| `apps/web-antd/src/views/design/users/UserTable.vue` | 用户表格展示与操作事件出口，不直接执行修改；权限标志控制操作按钮。 | 1 |
| `apps/web-antd/src/views/design/users/index.vue` | 用户管理页面：组合筛选、分页、详情、资料编辑、密码重置及任务额度弹窗。 | 6 |
| `apps/web-antd/src/api/request.ts` | 管理员 API 客户端，使用 code=0 的业务响应并统一处理令牌刷新及错误提示。 | 2 |
| `apps/web-antd/src/api/core/auth.ts` | 管理员登录、退出与刷新会话接口；刷新请求携带 Cookie，避免再次进入业务客户端刷新拦截。 | 1 |
| `apps/web-antd/src/api/core/user.ts` | 读取当前管理员资料，并指定内部用户管理为登录后的默认首页。 | 0 |
| `apps/web-antd/src/api/core/menu.ts` | 读取服务端菜单描述，供后端权限模式生成路由。 | 0 |
| `apps/web-antd/src/api/core/index.ts` | 汇总管理员身份、权限码、菜单与资料接口。 | 0 |
| `apps/web-antd/src/api/index.ts` | 对外导出应用层接口，业务页面复用同一请求边界。 | 0 |
| `apps/web-antd/src/store/auth.ts` | 管理登录加载状态、用户资料与退出流程；共享令牌和权限保存在公共 store。 | 3 |
| `apps/web-antd/src/store/index.ts` | 导出应用身份 store，供页面与请求拦截器共用。 | 0 |
| `apps/web-antd/src/main.ts` | 启动入口：按应用、版本和环境隔离偏好缓存，初始化完成后挂载后台。 | 0 |
| `apps/web-antd/src/bootstrap.ts` | 注册组件适配器、国际化、状态、权限指令及路由后挂载 Vue 应用。 | 1 |
| `apps/web-antd/src/app.vue` | 应用根组件，将后台语言、深浅色及紧凑主题传给 Ant Design。 | 0 |
| `apps/web-antd/src/preferences.ts` | 覆盖当前后台的默认首页、权限模式和会话刷新配置，并定义扩展偏好。 | 1 |
| `apps/web-antd/src/adapter/form.ts` | 将 Vben 表单字段映射到 Ant Design 的模型属性与校验规则。 | 4 |
| `apps/web-antd/src/adapter/vxe-table.ts` | 配置 VXE 表格默认行为与单元格渲染器，统一接入应用表单适配层。 | 1 |
| `apps/web-antd/src/adapter/component/index.ts` | 注册 Ant Design 基础组件适配，包括模型转接、懒加载与表单标签关联。 | 12 |
| `apps/web-antd/src/adapter/form-label-association.test.ts` | 验证延迟挂载与组合表单控件的原生输入元素仍能关联 label。 | 1 |
| `apps/web-antd/src/router/index.ts` | 创建应用路由器并注册公共与访问权限守卫。 | 1 |
| `apps/web-antd/src/router/guard.ts` | 协调路由加载进度、登录重定向及首次访问时的动态菜单生成。 | 0 |
| `apps/web-antd/src/router/access.ts` | 按偏好选择权限模式，映射页面与布局组件后生成可访问菜单和路由。 | 1 |
| `apps/web-antd/src/router/routes/index.ts` | 组装基础路由与业务路由；当前动态加载范围仅 design* 和 account 模块。 | 0 |
| `apps/web-antd/src/router/routes/core.ts` | 固定的登录、根入口及兜底页面定义，避免依赖登录后的菜单加载。 | 0 |
| `apps/web-antd/src/router/routes/modules/design.ts` | 接口文档内嵌页，支持环境变量指定地址并提供开发与生产默认值。 | 0 |
| `apps/web-antd/src/router/routes/modules/design-users.ts` | 内部用户管理菜单入口。 | 0 |
| `apps/web-antd/src/router/routes/modules/design-security.ts` | 后台管理员与角色权限菜单。 | 0 |
| `apps/web-antd/src/router/routes/modules/design-providers.ts` | 图片服务与渲染服务配置菜单。 | 0 |
| `apps/web-antd/src/router/routes/modules/design-presets.ts` | 推荐画布尺寸与编辑器能力配置菜单。 | 0 |
| `apps/web-antd/src/router/routes/modules/design-operations.ts` | 专题、任务、统计、导出与审计菜单。 | 0 |
| `apps/web-antd/src/router/routes/modules/design-catalog.ts` | 模板、分类与公共素材管理菜单。 | 0 |
| `apps/web-antd/src/router/routes/modules/account.ts` | 当前管理员个人中心路由。 | 0 |
| `apps/web-antd/src/router/routes/modules/dashboard.ts` | 上游仪表盘示例路由，当前业务路由聚合未加载此模块。 | 0 |
| `apps/web-antd/src/router/routes/modules/demos.ts` | 上游组件演示路由，当前业务路由聚合未加载此模块。 | 0 |
| `apps/web-antd/src/router/routes/modules/vben.ts` | 上游项目链接路由，当前业务路由聚合未加载此模块。 | 0 |
| `apps/web-antd/src/locales/index.ts` | 同步应用文案、Ant Design、Day.js 与 VXE 的语言资源及偏好。 | 2 |
| `apps/web-antd/src/layouts/index.ts` | 提供布局的异步入口及公共内嵌网页布局。 | 0 |
| `apps/web-antd/src/layouts/auth.vue` | 登录区域布局，展示应用品牌与国际化说明。 | 0 |
| `apps/web-antd/src/layouts/basic.vue` | 后台主布局，组合个人菜单、锁屏、过期登录弹窗和水印。 | 1 |
| `apps/web-antd/src/views/_core/authentication/login.vue` | 内部管理员账号密码登录入口，提交交由 auth store，其他登录方式隐藏。 | 0 |
| `apps/web-antd/src/views/_core/profile/index.vue` | 当前管理员个人中心，连接资料保存与修改本人密码接口。 | 2 |
| `apps/web-antd/src/views/_core/profile/base-setting.vue` | 上游个人资料表单示例，读取用户信息但角色选项为演示数据。 | 0 |
| `apps/web-antd/src/views/_core/profile/password-setting.vue` | 上游密码表单演示，仅显示成功提示；实际改密接口位于个人中心 index.vue。 | 1 |
| `apps/web-antd/src/views/_core/profile/notification-setting.vue` | 上游通知设置展示示例，字段值为本地示例数据。 | 0 |
| `apps/web-antd/src/views/_core/profile/security-setting.vue` | 上游安全设置展示示例，绑定信息为固定文案而非账号安全状态。 | 0 |
| `apps/web-antd/src/views/_core/fallback/coming-soon.vue` | 复用公共 Fallback 展示即将上线状态页。 | 0 |
| `apps/web-antd/src/views/_core/fallback/forbidden.vue` | 复用公共 Fallback 展示无权限状态页。 | 0 |
| `apps/web-antd/src/views/_core/fallback/internal-error.vue` | 复用公共 Fallback 展示服务错误状态页。 | 0 |
| `apps/web-antd/src/views/_core/fallback/not-found.vue` | 复用公共 Fallback 展示页面不存在状态页。 | 0 |
| `apps/web-antd/src/views/_core/fallback/offline.vue` | 复用公共 Fallback 展示网络离线状态页。 | 0 |
| `apps/web-antd/src/views/_core/about/index.vue` | 复用上游关于页面，展示项目与依赖信息。 | 0 |
| `apps/web-antd/src/views/dashboard/analytics/index.vue` | 上游仪表盘演示：指标与图表组合页，使用固定示例数据而非运营统计接口。 | 0 |
| `apps/web-antd/src/views/dashboard/analytics/analytics-trends.vue` | 上游仪表盘演示：趋势面积图，使用固定示例数据而非运营统计接口。 | 0 |
| `apps/web-antd/src/views/dashboard/analytics/analytics-visits.vue` | 上游仪表盘演示：月访问柱状图，使用固定示例数据而非运营统计接口。 | 0 |
| `apps/web-antd/src/views/dashboard/analytics/analytics-visits-data.vue` | 上游仪表盘演示：访问维度雷达图，使用固定示例数据而非运营统计接口。 | 0 |
| `apps/web-antd/src/views/dashboard/analytics/analytics-visits-sales.vue` | 上游仪表盘演示：业务占比玫瑰图，使用固定示例数据而非运营统计接口。 | 0 |
| `apps/web-antd/src/views/dashboard/analytics/analytics-visits-source.vue` | 上游仪表盘演示：访问来源环图，使用固定示例数据而非运营统计接口。 | 0 |
| `apps/web-antd/src/views/dashboard/workspace/index.vue` | 上游工作台演示：项目、快捷入口、待办及动态采用示例数据。 | 1 |
| `apps/web-antd/src/views/demos/antd/index.vue` | Ant Design 按钮、消息和通知的组件用法演示。 | 0 |
| `apps/web-antd/src/views/_core/authentication/code-login.vue` | 上游备用认证页面展示；当前管理员登录入口未开放此方式，不能视为已接入内部账户接口。 | 0 |
| `apps/web-antd/src/views/_core/authentication/forget-password.vue` | 上游备用认证页面展示；当前管理员登录入口未开放此方式，不能视为已接入内部账户接口。 | 1 |
| `apps/web-antd/src/views/_core/authentication/qrcode-login.vue` | 上游备用认证页面展示；当前管理员登录入口未开放此方式，不能视为已接入内部账户接口。 | 0 |
| `apps/web-antd/src/views/_core/authentication/register.vue` | 上游备用认证页面展示；当前管理员登录入口未开放此方式，不能视为已接入内部账户接口。 | 1 |
| `packages/effects/access/src/accessible.ts` | 共享菜单与动态路由生成，支持前端、后端及混合权限模式。 | 1 |
| `packages/effects/access/src/directive.ts` | 通过挂载时的权限判断移除无权查看的 DOM，不能作为接口授权边界。 | 3 |
| `packages/effects/access/src/use-access.ts` | 根据共享 store 提供角色和权限码匹配，以及权限模式切换。 | 2 |
| `packages/effects/access/src/access-control.vue` | 权限展示容器，以角色或权限码判断是否渲染默认插槽。 | 0 |
| `packages/effects/request/src/request-client/preset-interceptors.ts` | 响应拦截预设：业务解包、401 刷新排队及通用错误提示。 | 3 |
| `packages/effects/request/src/request-client/request-client.ts` | Axios 请求门面，组合拦截器、文件传输和流式读取。 | 2 |
| `packages/effects/request/src/request-client/modules/uploader.ts` | multipart 文件上传与请求头归一化，保留 Axios 的禁用默认头哨兵值。 | 3 |
| `packages/effects/request/src/request-client/modules/downloader.ts` | 以 Blob 读取文件内容的请求封装，不负责保存到用户磁盘。 | 2 |
| `packages/effects/request/src/request-client/modules/interceptor.ts` | 管理 Axios 请求与响应拦截器的注册。 | 3 |
| `packages/effects/request/src/request-client/modules/sse.ts` | 使用 fetch 读取文本流并复用请求头拦截；onMessage 接收解码分块而非解析后的 SSE 事件。 | 2 |
| `packages/effects/request/src/request-client/types.ts` | 请求配置、响应包络及拦截回调的共享类型。 | 9 |
| `packages/stores/src/setup.ts` | 初始化带应用命名空间的 Pinia 持久化；浏览器端编码存储不替代服务端密钥保护。 | 4 |
| `packages/stores/src/modules/access.ts` | 共享令牌、权限码、动态菜单与锁屏状态；仅声明的 pick 字段持久化。 | 5 |
| `packages/stores/src/modules/user.ts` | 缓存当前用户资料及角色集合，供界面和路由访问判断使用。 | 2 |
| `packages/stores/src/modules/timezone.ts` | 维护应用时区并同步日期工具，支持注入自定义读取和保存实现。 | 3 |
| `packages/stores/src/modules/dict.ts` | 字典数据加载与缓存，允许注入获取数据的处理器。 | 0 |
| `packages/stores/src/modules/tabbar.ts` | 多标签页状态、固定页签与组件缓存管理，保留原有关闭和序列化约定。 | 0 |
| `packages/effects/hooks/src/use-pagination.ts` | 内存数组分页状态，不负责服务端分页请求。 | 3 |
| `packages/effects/hooks/src/use-refresh.ts` | 借助标签页 store 刷新当前页面内容。 | 2 |
| `packages/effects/hooks/src/use-hover-toggle.ts` | 合并多个元素的悬停状态，分别延迟进入和离开并在作用域销毁时清理。 | 3 |
| `packages/effects/hooks/src/use-watermark.ts` | 共享全局水印实例；首次使用的组件注册卸载清理。 | 4 |
| `packages/effects/hooks/src/use-tabs.ts` | 把标签页操作绑定到当前路由，实际关闭、缓存及固定规则由 tabbar store 执行。 | 4 |
| `packages/effects/hooks/src/use-app-config.ts` | 读取开发环境变量或生产运行时配置，提供应用接口地址。 | 0 |
| `packages/effects/hooks/src/use-content-maximize.ts` | 通过布局偏好控制内容区最大化。 | 0 |
| `packages/effects/hooks/src/use-design-tokens.ts` | 把共享 CSS 主题变量适配到各 UI 库的主题 token，保留各库颜色格式约定。 | 0 |

## 其余文件保留说明

以下按目录归类列出未改写文件的数量。清点不等于每行人工审查；已有上游文档、注释和许可证保留，未对其他 UI 库的示例应用或基础库进行机械批量注释。

| 范围 | 保留文件数 | 原因 |
| --- | ---: | --- |
| `.commitlintrc.js` | 1 | 工具、文档示例、测试或工程配置，保留现有注释。 |
| `apps/backend-mock` | 47 | 其他 UI 示例、mock 或应用配置，保留原有说明。 |
| `apps/web-antd` | 1 | 其他 UI 示例、mock 或应用配置，保留原有说明。 |
| `apps/web-antdv-next` | 56 | 其他 UI 示例、mock 或应用配置，保留原有说明。 |
| `apps/web-ele` | 53 | 其他 UI 示例、mock 或应用配置，保留原有说明。 |
| `apps/web-naive` | 58 | 其他 UI 示例、mock 或应用配置，保留原有说明。 |
| `apps/web-tdesign` | 53 | 其他 UI 示例、mock 或应用配置，保留原有说明。 |
| `docs` | 84 | 工具、文档示例、测试或工程配置，保留现有注释。 |
| `internal` | 75 | 工具、文档示例、测试或工程配置，保留现有注释。 |
| `oxfmt.config.ts` | 1 | 工具、文档示例、测试或工程配置，保留现有注释。 |
| `oxlint.config.ts` | 1 | 工具、文档示例、测试或工程配置，保留现有注释。 |
| `packages/@core/base/design` | 11 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/@core/base/icons` | 4 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/@core/base/shared` | 54 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/@core/base/typings` | 5 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/@core/composables/src` | 16 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/@core/composables/tsdown.config.ts` | 1 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/@core/preferences/__tests__` | 3 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/@core/preferences/src` | 7 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/@core/preferences/tsdown.config.ts` | 1 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/@core/ui-kit/form-ui` | 48 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/@core/ui-kit/layout-ui` | 19 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/@core/ui-kit/menu-ui` | 21 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/@core/ui-kit/popup-ui` | 33 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/@core/ui-kit/shadcn-ui` | 277 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/@core/ui-kit/tabs-ui` | 13 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/constants/src` | 2 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/effects/access` | 2 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/effects/common-ui` | 92 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/effects/hooks` | 2 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/effects/layouts` | 115 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/effects/plugins` | 37 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/effects/request` | 7 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/icons/src` | 5 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/locales/src` | 6 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/preferences/src` | 1 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/stores/src` | 6 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/styles/src` | 6 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/types/src` | 2 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `packages/utils/src` | 14 | 共享基础库及测试，已有类型和上游说明；本轮补充的关键模块见上表。 |
| `playground` | 208 | 工具、文档示例、测试或工程配置，保留现有注释。 |
| `scripts` | 12 | 工具、文档示例、测试或工程配置，保留现有注释。 |
| `tests` | 1 | 工具、文档示例、测试或工程配置，保留现有注释。 |
| `vitest.config.ts` | 1 | 工具、文档示例、测试或工程配置，保留现有注释。 |
| `类型声明` | 17 | 自动生成或环境类型契约，不批量改写。 |
