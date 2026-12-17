# 漫游太阳系 · Solar Wander

TuoYuxuan 的个人静态博客。首页是站点入口，地球栏目收录工作随笔，界王星栏目是 Plog 版式页。

站点发布地址：[https://tuoyuxuan.github.io/SolarWander/](https://tuoyuxuan.github.io/SolarWander/)

## 页面

| 页面 | 路径 | 说明 |
| --- | --- | --- |
| 首页 | `/` | 英雄区，可进入地球和界王星 |
| 地球 · 工作随笔 | `/earth/` | 文章列表，链到各篇正文 |
| 文章 | `/earth/20230222/` 等 | 地球栏目的工作笔记正文 |
| 界王星 · Plog | `/king-kai-planet/` | Plog 列表页 |
| 搜索 | `/search/` | 按标题和正文检索当前地球文章 |

导航在各页共用：Home、Earth、King Kai's Planet、Search。窄屏使用菜单按钮展开同一组链接。

文章页评论使用 giscus，接到本仓库的 GitHub Discussions。每篇文章按页面路径对应一条讨论，分类是 Announcements。

## 发布

仓库是静态 HTML、CSS 和 JavaScript，没有单独的构建步骤。

GitHub Pages 从默认分支 `main` 发布站点根目录。推送到 `main` 后，Pages 会更新上面的公开地址。当前没有自定义域名文件。

本地预览可以用任意静态服务器，例如在仓库根目录运行：

```bash
python3 -m http.server 8000
```

然后打开 `http://127.0.0.1:8000/`。

搜索索引在 `js/searchdata.js`，只包含当前 `earth/` 下的文章路径和标题。新增或修改地球文章后，需要同步更新这份索引。

## 许可证

本仓库按内容类型分开授权：

- 文章和文字内容采用 [CC BY 4.0](LICENSE-CC-BY-4.0)。浏览器可直接阅读的文本副本是 [LICENSE-CC-BY-4.0.txt](LICENSE-CC-BY-4.0.txt)。
- 站点代码采用 [MIT](LICENSE)。浏览器可直接阅读的文本副本是 [LICENSE.txt](LICENSE.txt)。
