# 独立 emap 插件开发约定

在管理仓库的 `repos/<name>` 布局中，先阅读
[管理约定](../../AGENTS.md) 与 [插件开发 skill](../../.agents/skills/emap-plugin-development/SKILL.md)。
链接按本文件所在目录解析；模板目录和默认生成目录使用相同的相对层级。
不要查找宿主源码仓库中的旧 skill，不复制一份统一 skill 在此单独维护。

- 与其他插件共用根 Git 仓库；本插件独立 npm 包、lockfile、版本、验证与发布。不要创建嵌套 `.git`。
- 仅通过 `@mapseekai/emap` 的公开导出接入，不导入宿主内部源码或其他插件的私有文件。
- Cordis 固定 `4.0.0-rc.15`，保持 peer / external，不创造替代 Context 或插件包装器。
- Provider 通过 `ctx.provide` 注册服务、导出服务契约并增强 Cordis Context；消费者显式声明 `inject`。
- 资源通过 `ctx.effect` 归属插件，先登记资源释放，再提供服务；取消与过期结果保护需显式实现。
- 重计算使用 Worker，按实现需要设置队列、超时与内存预算；不共享跨地图的可变原生状态。
- 单元测试与实现同名 colocate，跨模块/生命周期/浏览器/公开契约验证放 `test/`。
- 业务/API 变更运行 `npm run verify`；按实际能力补充浏览器和包验证，不虚报模板尚不存在的检查。
- 仅文档变更检查引用、命令和契约；保留无关修改，未经授权不发布、推送或创建远端。

当前提供 PostGIS 只读网关、WKB/EWKB Dataset 转换与地图图层。实现边界和运行命令见 README。
