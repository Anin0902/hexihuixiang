# 河西回响｜西路军数字纪念馆

这是一个纯静态网站，不需要安装 Node.js，也不需要执行 `npm run build`。

## 上传到新的 GitHub 仓库

1. 先在电脑上解压下载的 ZIP。
2. 新建一个公开仓库。
3. 点击 **Add file → Upload files**。
4. 上传解压后目录里的全部文件和 `assets` 文件夹。请确保 `index.html` 位于仓库根目录，不要只上传 ZIP 文件。
5. 提交到 `main` 分支。

## Cloudflare Pages 设置

- Framework preset：`None`
- Build command：留空
- Build output directory：`/`
- Root directory：留空
- Production branch：`main`

仓库有新提交后，Cloudflare Pages 会自动重新部署。

## 内容结构

- `journey.html`：六节点动画历史时间轴
- `event.html?id=...`：六个历史事件详情
- `archive.html` / `person.html?id=...`：四位人物档案
- `memory.html`：精神回响
- `museum.html`：高台中国工农红军西路军纪念馆导览
- `quiz.html`：十题互动问答

网站内六张事件头图为 AI 历史情境复原图，均已明确标注，并非真实历史照片。
