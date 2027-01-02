# 10_三科刷题_下

期末剩余三科的刷题网页，前端复用 `09_三科刷题`（同一套 index.html / app.js / style.css 架构）。

## 科目与题量

| key | 科目 | 题量 | 题型分布 | 无答案 |
|---|---|---:|---|---:|
| `mol` | 分子生物学 | 111 | 判断 38 · 填空 31 · 名词解释 22 · 简答 18 · 论述 2 | 0 |
| `nb` | 农业植物病理学 | 244 | 单选 83 · 多选 52 · 判断 44 · 填空 7 · 简答 14 · 论述 4 · 问答 40 | 1 |
| `weed` | 农田杂草学 | 492 | 单选 120 · 多选 55 · 判断 89 · 名词解释 119 · 填空 53 · 简答 49 · 论述 7 | 113 |
| `yktp`（范围 chip「PPT习题」） | 农病 · 雨课堂课件内嵌习题 | 70 | 单选 68 · 多选 2 | 0（全 AI 参考答案） |
| `yktl`（范围 chip「临时习题」） | 农病 · 课堂当堂发布习题 | 31 | 单选 29 · 多选 2 | 0（9 题 AI 参考答案） |

- 杂草 113 条 `na:true`（第五章「化学除草剂」原卷选择/判断无答案），进入「无答案池」，不判分、只记自己选的答案。
- 无答案题在默认题池里被「隐藏无答案」开关过滤，需要时到「原卷无答案」标签下做。

## 2027-01-01：雨课堂习题两卡 + PPT 思考题补充

- **农病科目 → 范围栏新增两个 chips：「PPT习题」「临时习题」**（照 09 徐航/焦雅/学习通原题 的接法）
  - `window.QUIZ.yktp`：70 题，id `yktp-1..70` = 雨课堂课件内嵌习题（未发送，`problems.json` 的 `sent=false`）
  - `window.QUIZ.yktl`：31 题，id `yktl-1..31` = 课上随时发布的临时习题（`sent=true`，带当堂作答/对错 → 写进 `ref` 尾「当堂作答 BCD ✘」）
  - 来源：`C:\Users\xrkseek\Desktop\function\农病_雨课堂\课堂习题\`（101 张截图 → RapidOCR 带坐标解析 → 题干/选项/答案；
    `tools/_ocr_nb_quiz_box.py` → `tools/parse_nb_quiz.py` → `tools/build_nb_ykt.py`）；
    `correct=1` 的题用平台判定答案（不标 AI），其余（课件内嵌 + 当堂答错/未答）标 `ai:true`（AI 参考答案）
  - 101 题去重后 42 个唯一题；错字已清（分蘖盛期、分蘖期、「此处添加选项内容」占位删）
  - 「有答案」页学科 chips 也同步出现「PPT习题 70」「临时习题 31」
- **农病主观题 +8 道 PPT 思考题/讨论题**（id `nb-ppt1..8`，简答 5 + 论述 3，`ai:true`）
  - 来自 13 套主课件的「讨论/思考题」页（`13_农业植物病理学_课件PPT`）；
  - 题目+参考答案要点：`01_农业植物病理学/精编/农病_PPT主观题补充.md`
  - nb 236 → 244（有答案 940 → 948）
- `app.js` 补 `yktp`/`yktl` 的 scope / ALL / 计数 / 题卡标签 / gotoItem / 搜索 / 全屏池 等 14 处接点

## 数据来源 / 生成链路

- 分子：`05_分子生物学/精编/分子_复习题_精编.md` → `tools/build_mol.py` → `tools/_out/mol.json`
- 农病：`01_农业植物病理学/精编/…` → `tools/build_nb.py` → `tools/_out/nb.json`
- 杂草：`06_农田杂草学/精编/杂草_习题_精编.md` → `tools/build_weed.py` → `tools/_out/weed.json`
  - 另用微信收到的 `杂草学.docx`（带「正确答案」）→ `tools/build_weed_doc.py` → `tools/_out/weed_doc.json`
  - `tools/merge_weed.py` 合并 + 去重；`tools/clean_weed.py` 清掉 33 条模板占位题、把 √/× 选项的题转成判断
- 合成：`tools/make_new_san.py` → `data.js`（`window.QUIZ = {order:['mol','nb','weed'], subjects:{…}}`）

## 前端改动（相对 09）

- 默认科目 `S.sub = 'mol'`；localStorage 前缀 `s3b*_v1`（与 09 的 `s3*_v1` 隔离）
- 骨架背诵入口 `skMap = {}`（三科都没有骨架页）
- title / h1 / 搜索 placeholder 改成三科内容

## 使用

浏览器直接打开 `index.html`。全部数据在 `data.js` 里，无后端依赖。

## 校验

```
node --check 10_三科刷题_下/app.js
node --check 10_三科刷题_下/data.js
node tools/_check_new.cjs   # 558 题，0 errs（id 唯一 / 单选 a 越界 / 多选字母越界 / 判断 bool）
```
