# 农虫实验 · 认虫复习

《农业昆虫学实验 1》认虫复习网页（纯静态，离线也可用）。

**在线**：https://xrkseek.github.io/nongchong-shibi/

## 内容

- **看图** —— 147 题：课件无字图 105 + 网络实拍图 42
  - 刷题模式：看无字图选 1–4，选完才显示 `带字原图 + 虫名 + 目·科·属 + 学名 + 要点`
  - 过图模式：一张张看；点「展开」＝带字原图 + 虫名 + 分类 + 学名 + 要点，再点收起
  - 顺序：按虫害 / 按目·科 / 打乱（默认打乱）
- **速查表** —— 107 条，可搜索；两种顺序（按虫害类别 / 按目·科）；
  卡片带 目·科·属 + 学名；图片下方按钮展开 / 收起看各课件图与网络实拍图
- **图片预缓存** —— 打开页面后后台把 252 张图全部拉一遍（右上角显示 `图片缓存 n/252`）；
  配合 Service Worker 写进 Cache Storage：之后再打开、切题、翻图都是本地秒出，断网也能用
- 图片都带 `width/height`（生成时写入）→ 加载前就占好位，不会跳版；图片 `decoding=async`

## 目录

- `index.html`、`农虫实验_认虫复习.html` —— 同一份网页
- `sw.js` —— Service Worker（页面 network-first、图片 cache-first）
- `resources/农虫实验PDF/` —— 图片资源（hires / hires_textless / docx_imgs / docx_textless / webimg）
- `.nojekyll` —— 让 GitHub Pages 不做 Jekyll 处理（否则 `_raw_image*.png` 会被忽略）

图片来自课件与 Wikimedia Commons，个人学习用。
