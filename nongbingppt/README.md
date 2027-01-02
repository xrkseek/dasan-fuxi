# 13_农业植物病理学_课件PPT

农业植物病理学Ⅰ · 雨课堂「课堂 PPT」网页版（照 `12_农田杂草学_课件PPT` 同款结构）。

- 来源：`C:\Users\xrkseek\Desktop\function\农病_雨课堂\课堂PPT\`（12 次课堂 · 42 份 PDF · 1904 页）
- 只保留**老师主课件**：删掉 26 套学生翻转课堂汇报（另去掉 3 份 100% 重复导出）→ 13 套 1329 页
- 同章多版本再去重（逐页 OCR 文本相似度 95–100% = 同一套）→ **每章只留最新版：6 套主课件 · 636 页**（`pages/cNN_pNNN.jpg`，1280×960 原图渲染）
- 每页文字：RapidOCR 全量 OCR（`tools/ocr_nb_ppt.py` → `tools/_out/nb_ppt_ocr.json`），用于「全书搜索」和页下文字提示（抽检见 `tools/audit/nb_ppt_ocr_抽检_2027-01-01.md`）

## 用法
双击 `index.html`（或 `dist/dasanfuxi/nongbingppt/` 在线版）
- 左上章节选择 / 目录：6 套主课件（`章节下拉` + 抽屉里的 `tabs` 是每套的简称 + 页数）
- ← → / PageUp·PageDown 翻页（跨章连续），Home/End 首尾页
- 页码框跳页、进度条拖动
- 右上搜索框：搜全书 OCR 文字（命中条目点击直达）
- 「目录」抽屉：缩略图 + 「缓存」状态（Service Worker 离线，`nongbing-ppt-v1`）
- 记住上次阅读位置（localStorage `nongbing_ppt_last`）、hash `#c01p12` 可直链

## 生成
- `tools/build_nb_ppt_render.py` → 页图 + `tools/_out/nb_ppt_book.json`
- `tools/ocr_nb_ppt.py [每批页数]` → OCR 文字 `tools/_out/nb_ppt_ocr.json`（断点续跑）
- `tools/build_nb_ppt_html.py` → index.html / sw.js / manifest / icon / README（本文件由该脚本生成）
