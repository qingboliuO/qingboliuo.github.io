# Qingbo Liu · 刘青博

[English](https://qingboliuo.github.io/?lang=en) · [中文](https://qingboliuo.github.io/?lang=zh)

个人学术主页，收录论文、机器人研究和本科生创新项目。网站使用 Jekyll，由 GitHub Pages 从 `main` 分支的根目录发布。

## 更新内容

在 GitHub 上打开相应的文件，点击铅笔图标编辑，提交到 `main` 后等待 Pages 重新构建。添加论文或项目时可复制文件中的一整条记录，保留原来的缩进。中英文内容放在同一条记录里。

| 要更新的内容 | 文件 |
| --- | --- |
| 姓名、简介、学校、邮箱、ORCID 与 GitHub | [_data/profile.yml](_data/profile.yml) |
| 论文、DOI 和 BibTeX | [_data/papers.yml](_data/papers.yml) |
| 科研项目 | [_data/projects.yml](_data/projects.yml) |
| 学生项目 | [_data/students.yml](_data/students.yml) |
| 导航 | [_data/navigation.yml](_data/navigation.yml) |
| 头像 | [assets/portrait.webp](assets/portrait.webp) |
| 网页结构、排版和交互 | [index.html](index.html) · [CSS](assets/homepage.css) · [JavaScript](assets/homepage.js) |

论文的 `key` 需要唯一。模板原有的示例合集已在 [_config.yml](_config.yml) 中排除。

## 科研项目与学生项目图集

在 [科研项目](_data/projects.yml) 和 [学生项目](_data/students.yml) 中分别维护双语标题、平台、技术和介绍。两个栏目使用同一种格式，`id` 在整页中必须唯一。`cover` 是 16∶9 封面，`media` 按顺序列出视频和照片。文件都存放在 `assets/` 中，数据里只填文件名。`icon` 可选 `play` 和 `photo`。视频可用 `marks`、`marks_zh` 标记动作时间，例如 `6|香蕉~23|西瓜`。设置 `hidden: true` 可从页面隐藏某一项目，仓库里的记录仍然公开。

[项目样式](assets/projects.css) 和 [媒体查看器](assets/project-viewer.js) 共用首页的中英文切换按钮。

## Credits

Adapted from [Shitong Luo’s academic-homepage](https://github.com/luost26/academic-homepage) under the [MIT License](LICENSE). Lato is distributed under the [SIL Open Font License](assets/OFL.txt).
