# emap-__SLUG__-plugin

emap 原生 Cordis 插件包。源码位于 `emap-plugin` 单 Git 仓库中，但本包独立版本、验证和 npm 发布。

```sh
npm install
npm run verify
```

在宿主地图接入后，可通过 `map.ctx.__SERVICE__` 读取服务。

```ts
const fiber = map.ctx.use(__SERVICE__Plugin());
await fiber;
```

Cordis `4.0.0-rc.15` 由宿主提供，资源释放由 `ctx.effect` 管理。
不要在插件目录创建独立 Git 仓库；提交从项目根目录统一完成，npm 发布仍从本插件目录单独执行。
