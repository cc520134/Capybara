# 个人作品集网站

一个高品质的个人网站，采用现代化的技术栈和设计风格。

## 技术栈

- **框架**: Next.js 14
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **动画**: Framer Motion
- **图标**: Lucide React

## 功能特性

- 响应式设计，适配所有设备
- 深色/浅色主题切换
- 流畅的动画效果
- 玻璃态设计风格
- 作品集展示与筛选
- 技能可视化展示
- 联系表单
- 平滑滚动导航

## 开始使用

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

## 项目结构

```
personal-portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   └── components/
│       ├── hero-section.tsx
│       ├── about-section.tsx
│       ├── portfolio-section.tsx
│       ├── skills-section.tsx
│       ├── contact-section.tsx
│       ├── navigation.tsx
│       ├── theme-provider.tsx
│       └── footer.tsx
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 自定义配置

你可以通过修改以下文件来自定义网站：

- `src/components/hero-section.tsx` - 首页英雄区
- `src/components/about-section.tsx` - 关于我
- `src/components/portfolio-section.tsx` - 作品集
- `src/components/skills-section.tsx` - 技能展示
- `src/components/contact-section.tsx` - 联系方式

## 部署

本项目可以部署到 Vercel、Netlify 或其他支持 Next.js 的平台。

## 许可证

MIT