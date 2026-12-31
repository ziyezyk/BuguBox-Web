# 布谷音盒（BuguBox）宣传站

纯静态宣传网页：不需要构建、不依赖外部资源，直接双击 `index.html` 即可预览，也可整体部署到 GitHub Pages 或任意静态托管。

## 在线预览

- 官网：<https://bugubox.ziyezyk.uk>

## 页面

| 文件 | 内容 |
|---|---|
| `index.html` | 首页：Hero（7 键跟弹动画示意）、功能概览、五种玩法概览（多键折叠谱 / 布谷快跑 / 布谷接盘 / 布谷传说 / 布谷御环）、判定矩形可视化、下载入口与免责说明 |
| `features.html` | 功能说明：内置曲库与导入规则、编谱器、跟弹悬浮层与发声、评分 / 更新 / 设置 / 导入导出、安全与隐私 |
| `gameplay.html` | 玩法详解：多键折叠谱、布谷快跑、布谷接盘、布谷传说、布谷御环、判定矩形可视化、玩法互转与还原 |
| `download.html` | 下载：版本与 SHA256、三步上手、文档与许可、免责声明 |

## 目录

```
bugubox-web/
├─ index.html / features.html / gameplay.html / download.html
├─ assets/
│  ├─ css/style.css      浅色主题、响应式、五线谱 / 音符装饰、SVG 动画与滚动渐显（无外部字体 / 脚本）
│  ├─ js/main.js         移动端菜单、导航滚动阴影、IntersectionObserver 渐显
│  └─ img/app.ico        软件图标（来自 bugubox/res/app.ico）
└─ README.md
```

## 说明

- 示意图当前为内联 SVG 手绘，未使用软件截图；后续可将真实截图放入 `assets/img/` 并替换对应 `<svg>` 块。
- 仅浅色模式；已适配窄屏（≤720px 单列 + 折叠菜单）并尊重 `prefers-reduced-motion`。
- 下载包名、大小与 SHA256 与 `release/0.9.1/BuguBox-v0.9.1-win64.zip` 对应；发新版本时同步修改 `index.html` 与 `download.html` 中的版本号、大小与校验值。
