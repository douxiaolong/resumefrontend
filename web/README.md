# LZ 个人网站

根据设计稿实现的个人作品集网站，面向后端开发工程师展示。

## 技术栈

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- React Router
- Lucide React（图标）

## 页面

| 路由 | 说明 |
|------|------|
| `/` | 首页（Hero、关于、技术栈、工作经历、精品项目） |
| `/about` | 关于我（统计、技能条、理念、成就、爱好） |
| `/projects` | 项目列表（筛选、搜索、分页） |
| `/projects/:id` | 项目详情（架构图、功能、成果） |
| `/blog` | 博客列表 |
| `/blog/:id` | 博客详情（正文 + 目录） |
| `/opensource` | 开源项目 |
| `/resume` | 简历（可打印） |
| `/contact` | 联系表单 |

## 开发

```bash
cd web
npm install
npm run dev
```

## 构建

```bash
npm run build
npm run preview
```

## 自定义内容

编辑 `src/data/index.ts` 即可修改个人信息、项目、博客、经历等文案。
