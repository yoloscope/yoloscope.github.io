# [Yoloscope · 个人工作室](https://yoloscope.github.io/)

[中文首页](https://yoloscope.github.io/?lang=zh) · [English](https://yoloscope.github.io/?lang=en) · [作品展示](https://yoloscope.github.io/?lang=zh#project/story) · [Presentation](https://yoloscope.github.io/?lang=en#project/story)

首页分为[剧本杀](https://yoloscope.github.io/?lang=zh#jubensha)和[生活与工具](https://yoloscope.github.io/?lang=zh#everyday)。点封面或名称看介绍，点卡片上的主按钮打开项目。作品展示支持左右键、触屏滑动、底部缩略图和 Esc 退出。在支持的设备上还可以切换全屏。

| 分区 | 作品介绍 | 体验 |
| --- | --- | --- |
| 剧本杀 | [流氓叙事](https://yoloscope.github.io/?lang=zh#project/story) | [互动影游](https://yoloscope.github.io/liumang-xushi/) · [故事与画廊](https://yoloscope.github.io/story.html) |
| 剧本杀 | [剧本杀贴皮心测](https://yoloscope.github.io/?lang=zh#project/masks) | [开始心测](https://yoloscope.github.io/juben-tiepi-quiz/) |
| 剧本杀 | [剧本杀知识问答](https://yoloscope.github.io/?lang=zh#project/quiz) | [选本答题](https://jvbensha-quiz.pages.dev/) |
| 生活与工具 | [钢琴谱库](https://yoloscope.github.io/?lang=zh#project/piano) | [分段跟弹](https://yoloscope.github.io/piano-library/) |
| 生活与工具 | [Slope Plus](https://yoloscope.github.io/?lang=zh#project/snow) | [查看雪迹](https://yoloscope.github.io/slope-plus/) |
| 生活与工具 | [Nimo Companion](https://yoloscope.github.io/?lang=zh#project/nimo) | 眼镜字幕、导航和提词的交互示意 |

## 分享与语言

- 首页的「分享」发送工作室网址。展示页右上角的「分享介绍」发送当前作品页。点右下方二维码可放大，带朋友直接进入对应项目。仅提供介绍的作品继续指向介绍页。
- 分享链接中的 `?lang=zh` 或 `?lang=en` 控制首次打开的语言。手动选择会保存在当前浏览器。项目打开后的语言由各自的网站决定。
- [中文首页二维码](assets/codes/home-zh.png) · [English QR](assets/codes/home-en.png) · [通用二维码](assets/studio.png)

## 新增作品

1. 将横幅插图放在 `assets/`。建议使用 16∶9 的 WebP，主体放在中间偏右，给横幅左侧标题留空间。
2. 在 [index.html](index.html) 中相应的 `.collection` 里复制一篇 `article.project`。设置唯一的 `data-id`、分类 `data-kind` 和封面文件名 `data-art`。卡片顺序同时决定首页轮播和展示顺序。
3. 更新标题、分类、简介、图片替代文字、链接和 `template` 中的介绍。中文保留在正文和属性中，英文放在 `data-en` 及对应的 `data-en-*` 属性里。新增分类时，在 [portfolio.js](portfolio.js) 的分类词表里补上英文。
4. 体验入口使用公开可访问的产品网址。没有对外入口时可参考 Nimo 的示意按钮。按需设置 `data-feature` 预览弹窗，未提供预览的项目会显示作品介绍按钮。
5. 在 `assets/codes/` 添加 `项目ID-zh.png` 和 `项目ID-en.png`，分别编码对应语言的 `#project/项目ID` 链接。有体验链接的项目再添加 `项目ID.png`。使用手机验证每个二维码。
6. 用本地静态服务器预览。检查两个语言版本、窄屏和横屏、分类、列表、分享、直接打开介绍链接与浏览器返回。GitHub Pages 从 `main` 根目录发布，无需打包。

## 文件

- [portfolio.css](portfolio.css) 与 [portfolio.js](portfolio.js) 管理首页、作品展示和可选的预览。
- [language.js](language.js) 与 [language.css](language.css) 管理两页的语言状态。
- [story.html](story.html)、[studio.js](studio.js)、[studio.css](studio.css) 和 [gallery.css](gallery.css) 提供《流氓叙事》片头与五张画面。
- [工作室分享封面](assets/portfolio-social.jpg) 及部分项目封面为 AI 辅助绘制的概念插画。各项目保留独立的发布方式。
