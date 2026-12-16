# [Yoloscope 个人工作室](https://yoloscope.github.io/)

工作室首页收录个人项目。点击封面或标题进入项目，也可以先看片头或试听。

| 项目 | 线上入口 | 仓库 |
| --- | --- | --- |
| 流氓叙事 | [游戏](https://yoloscope.github.io/liumang-xushi/) · [作品介绍和画廊](https://yoloscope.github.io/story.html) | [liumang-xushi](https://github.com/yoloscope/liumang-xushi) |
| 钢琴谱库 | [曲目和跟弹](https://yoloscope.github.io/piano-library/) · [平板二维码](https://yoloscope.github.io/piano-library/practice-qr.png) | [piano-library](https://github.com/yoloscope/piano-library) |

## 添加一项作品

1. 将项目发布到独立仓库或其他稳定网址。先确认新网址可以打开。
2. 在 `assets/` 加入一张横向封面。用接近 16∶9 的画幅，重要内容尽量居中，便于平板竖屏裁切。
3. 在 [index.html](index.html) 的 `.projects` 中复制一个 `article`，填写 `data-kind`、封面和替代文字、标题、简介、分类和链接。封面、标题、主按钮都要指向新项目。页面会自动统计数量并生成分类。
4. 预览和指南都是可选的。没有对应内容时移除相关按钮。若需要预览，给弹窗使用独立的 `id`，并让按钮的 `data-panel` 指向该值。
5. 用手机和平板横竖屏检查网格、列表和链接，提交到 `main` 后 GitHub Pages 从根目录发布。

## 文件说明

- [portfolio.css](portfolio.css) 和 [portfolio.js](portfolio.js) 负责作品集的布局、筛选、预览和分享。
- [story.html](story.html)、[studio.css](studio.css) 和 [studio.js](studio.js) 保留《流氓叙事》的作品专页、五张画面和片头。
- [工作室二维码](assets/studio.png) 指向首页。钢琴谱库的二维码和试听音频由谱库仓库提供。增加曲目只需更新谱库。
- 在本地预览整站时，把两个项目发布目录分别映射到 `/liumang-xushi/` 和 `/piano-library/`。线上由三个 GitHub Pages 站点共同提供，无需将子项目复制到本仓库。
