# [Yoloscope · 个人工作室](https://yoloscope.github.io/)

[中文首页](https://yoloscope.github.io/?lang=zh) · [English](https://yoloscope.github.io/?lang=en) · [作品展示](https://yoloscope.github.io/?lang=zh#project/story) · [Presentation](https://yoloscope.github.io/?lang=en#project/story)

首页分为[剧本杀](https://yoloscope.github.io/?lang=zh#jubensha)和[生活与工具](https://yoloscope.github.io/?lang=zh#everyday)。点封面或名称看图文介绍，点卡片上的主按钮打开项目。作品展示支持左右键、触屏滑动、底部缩略图和 Esc 退出。在支持的设备上还可以切换全屏。

| 分区 | 作品介绍 | 体验 |
| --- | --- | --- |
| 剧本杀 | [流氓叙事](https://yoloscope.github.io/?lang=zh#project/story) | [互动影游](https://yoloscope.github.io/liumang-xushi/) · [人物与旧物](https://yoloscope.github.io/story.html) |
| 剧本杀 | [剧本杀贴皮心测](https://yoloscope.github.io/?lang=zh#project/masks) | [开始心测](https://yoloscope.github.io/juben-tiepi-quiz/) |
| 剧本杀 | [剧本杀知识问答](https://yoloscope.github.io/?lang=zh#project/quiz) | [选本答题](https://jvbensha-quiz.pages.dev/) |
| 生活与工具 | [钢琴谱库](https://yoloscope.github.io/?lang=zh#project/piano) | [分段跟弹](https://yoloscope.github.io/piano-library/) |
| 生活与工具 | [Slope Plus](https://yoloscope.github.io/?lang=zh#project/snow) | [查看雪迹](https://yoloscope.github.io/slope-plus/) |
| 生活与工具 | [Nimo Companion](https://yoloscope.github.io/?lang=zh#project/nimo) | 安卓首页、导航与提词测试输出、Nimo 产品图 |

## 分享与语言

- 首页的「分享」提供当前语言的工作室网址。展示页右上角的「分享介绍」可复制当前作品网址或保存二维码。点右下方二维码可放大，带朋友直接进入对应项目。仅提供介绍的作品继续指向介绍页。
- 分享链接中的 `?lang=zh` 或 `?lang=en` 控制首次打开的语言。手动选择会保存在当前浏览器。项目打开后的语言由各自的网站决定。
- [中文首页二维码](assets/codes/home-zh.png) · [English QR](assets/codes/home-en.png) · [通用二维码](assets/studio.png)

## 画面与出处

[分享卡片](assets/studio-tour.jpg)由六个项目的封面排成。前五张是对应主题的实拍照片，进入项目介绍可以查看实际界面。点击画面可以放大或切换原始尺寸，放大后用左右键切图，按 Esc 返回当前项目。

| 项目 | 封面原图 | 图文介绍中的画面 |
| --- | --- | --- |
| 流氓叙事 | [Arvid Skywalker](https://unsplash.com/photos/black-and-silver-camera-on-brown-wooden-table-Bhe2f_DauCY) | 故事前言、回看与分支 |
| 剧本杀贴皮心测 | [Angel Balashev](https://unsplash.com/photos/collection-of-ornate-venetian-masks-displayed-on-display-cxjz_vJgmhs) | 第一幕、测试设置 |
| 剧本杀知识问答 | [K. K.](https://unsplash.com/photos/old-desk-with-books-inkwell-and-papers-znh0IwsP4kU) | 流氓叙事、四选一、流芳 |
| 钢琴谱库 | [Joachim Schnürle](https://unsplash.com/photos/sheet-music-rests-on-a-wooden-piano-keyboard-VyHQ41BPN3s) | 横屏 · 右手、竖屏 · 合手、弹唱 |
| Slope Plus | [Tim Oun](https://unsplash.com/photos/a-skier-descends-a-snowy-mountain-slope-azWiTo56LPw) | 滑行热力图、探索与奖章 |
| Nimo Companion | [MentraOS · Nimo](https://github.com/Mentra-Community/MentraOS/blob/a9ee4af07a01bc8f5a51a1dcc0715f06005e56ac/images/glasses/nimo.png) | 导航、安卓首页、提词、眼镜 |

- 五张封面照片的来源可在页脚「图片来源」中查看。参见 [Unsplash 许可](https://unsplash.com/license)。
- Nimo 产品图原文件来自 MentraOS 的 `images/glasses/nimo.png`，© 2026 Mentra Labs, Inc.，随附 [Apache License 2.0](assets/photos/MentraOS-LICENSE.txt)。Nimo Companion 为独立开发的应用。导航和提词画面来自程序测试输出，安卓端截图展示未连接状态。
- [项目画面](assets/screens/)使用实际界面。雪场取自 Slope Plus 的公开示例，底图与数据署名保留在图中。影游介绍页只展示摄影与文字界面。原作片头包含生成式工具辅助绘制的插画，访客可在游玩须知中自行打开。

## 新增作品

1. 将项目封面放入 `assets/photos/`，将实际界面截图放入 `assets/screens/`。剔除个人资料、设备标识和未获许可公开的内容。在「图片来源」里填写来源。
2. 在 [index.html](index.html) 的对应分组中复制一篇 `article.project`，更新 `data-id`、`data-kind`、`data-cover`、`data-alt` 和卡片图片。卡片顺序也是展示顺序。
3. 更新项目标题、简述、轮播文案、分类与关键数字。在 `template.description` 放详细介绍，在 `template.frames` 中放每张截图的文件名、切换按钮名和图注。竖图加 `data-tall`，方图加 `data-square`，来自封面目录的产品图加 `data-photo`。
4. 中文保留在正文和属性中，英文写入 `data-en` 和相应的 `data-en-*` 属性。新增分类时补上 [portfolio.js](portfolio.js) 的分类英文名。体验链接应指向公开产品，只有介绍时可以参考 Nimo 的看图按钮。
5. 在 `assets/codes/` 添加 `项目ID-zh.png` 和 `项目ID-en.png`，指向相应语言的 `#project/项目ID`。提供体验链接的项目再添加 `项目ID.png`，指向体验网址。
6. 使用本地静态服务器检查两种语言、横竖屏、分类筛选、切图和分享链接。替换 1200 × 630 的分享卡片。GitHub Pages 从 `main` 根目录发布。

## 文件

- [portfolio.css](portfolio.css)、[screens.css](screens.css) 与 [portfolio.js](portfolio.js) 管理首页、展示模式和原图查看。
- [language.js](language.js) 与 [language.css](language.css) 管理语言切换。
- [story.html](story.html)、[studio.js](studio.js)、[studio.css](studio.css) 和 [gallery.css](gallery.css) 管理《流氓叙事》人物、旧物和游玩须知。
