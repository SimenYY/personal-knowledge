# 个人信息管理系统（个人知识库）- 设计文档

**项目:** personal-knowledge  
**日期:** 2026-03-26  
**设计者:** Superpowers brainstorming

## 概述

全方位个人信息管理系统/个人知识库，用于管理：
- 笔记/文章（知识整理、技术笔记、长篇感悟）
- 生活记录/日记（日常感悟、生活记事）
- 摘录收藏（网页摘录、文章片段、好句收藏）

## 架构与技术栈

| 层级 | 技术选型 |
|------|----------|
| 前端 | React 18 + TypeScript + Tailwind CSS |
| 后端 | Python FastAPI + SQLAlchemy ORM |
| 数据库 | SQLite（单文件，零依赖，容易备份迁移） |
| 认证 | 单用户密码登录（bcrypt 密码哈希）+ Session 认证 |
| 部署 | 支持 Docker 一键部署，也支持直接运行 |

## 内容类型设计

三种独立内容类型，每种有特定字段：

### 1. 笔记/文章 (`notes` 表)
用于知识整理、技术笔记、长篇感悟

| 字段 | 类型 | 说明 |
|------|------|------|
| id | integer | 主键 |
| title | string | 标题 |
| content | text | 富文本内容 (HTML/Markdown) |
| created_at | datetime | 创建时间 |
| updated_at | datetime | 更新时间 |
| is_public | boolean | 是否公开（预留） |

### 2. 生活记录/日记 (`diary_entries` 表)
用于日常感悟、生活记事

| 字段 | 类型 | 说明 |
|------|------|------|
| id | integer | 主键 |
| content | text | 日记内容 |
| mood | string | 心情 (可选) - 例如：happy/neutral/sad/stressed |
| weather | string | 天气 (可选) - 例如：sunny/rainy/cloudy |
| created_at | date | 记录日期 |
| updated_at | datetime | 更新时间 |

### 3. 摘录收藏 (`collections` 表)
用于收藏网页、文章片段、好句摘录

| 字段 | 类型 | 说明 |
|------|------|------|
| id | integer | 主键 |
| original_text | text | 原文摘录 |
| source_url | string | 来源 URL (可选) |
| source_author | string | 来源作者 (可选) |
| personal_note | text | 个人批注 (可选) |
| created_at | datetime | 创建时间 |
| updated_at | datetime | 更新时间 |

### 标签系统 (`tags` + `content_tags`)

- `tags` 表：id, name, color, created_at
- `content_tags` 关联表：content_id, content_type, tag_id
- 支持多标签分类，一个内容可以有多个标签

### 用户表 (`users`)

- 单用户模式，只存储一个管理员用户
- 字段：id, username, password_hash, created_at

### 附件/图片 (`attachments`)

- id, content_type, content_id, file_path, file_name, mime_type, created_at
- 存储上传的图片和附件

## 功能模块

### 认证
- 登录页面（用户名+密码）
- 登出
- Session 保持登录状态

### 内容管理
- **笔记** - 列表查看、创建、编辑、删除、富文本编辑器
- **日记** - 日历浏览列表、创建、编辑、删除
- **收藏** - 列表查看、创建、编辑、删除
- **标签** - 创建/编辑/删除标签，按标签筛选内容

### 搜索
- 全文搜索（标题 + 内容）
- 支持按类型、标签筛选
- 按时间倒序排列（最新优先）

### 导出
- 导出全部内容为 JSON 备份
- 支持单篇导出为 Markdown

### 其他
- 浅色/深色主题切换
- 图片/附件上传
- 移动端适配

## 页面布局

**两栏布局：**
- 左侧侧边栏：导航（分类入口、标签云）
- 右侧主内容区：列表 / 编辑 / 详情

## API 设计（FastAPI）

### 认证
- `POST /api/auth/login` - 登录
- `POST /api/auth/logout` - 登出
- `GET /api/auth/me` - 获取当前用户信息

### 笔记
- `GET /api/notes` - 列表（支持分页、搜索、标签筛选）
- `GET /api/notes/{id}` - 获取单个
- `POST /api/notes` - 创建
- `PUT /api/notes/{id}` - 更新
- `DELETE /api/notes/{id}` - 删除

### 日记
- `GET /api/diary` - 列表（支持分页、月份筛选）
- `GET /api/diary/{id}` - 获取单个
- `POST /api/diary` - 创建
- `PUT /api/diary/{id}` - 更新
- `DELETE /api/diary/{id}` - 删除

### 收藏
- `GET /api/collections` - 列表（支持分页、搜索、标签筛选）
- `GET /api/collections/{id}` - 获取单个
- `POST /api/collections` - 创建
- `PUT /api/collections/{id}` - 更新
- `DELETE /api/collections/{id}` - 删除

### 标签
- `GET /api/tags` - 获取所有标签
- `POST /api/tags` - 创建标签
- `PUT /api/tags/{id}` - 更新标签
- `DELETE /api/tags/{id}` - 删除标签

### 搜索
- `GET /api/search` - 全局搜索

### 导出
- `GET /api/export/json` - 导出全部内容为 JSON

### 附件
- `POST /api/upload` - 上传附件
- `GET /api/attachments/{filename}` - 下载/查看附件

## 前端路由

- `/login` - 登录
- `/` - 首页（默认跳转到笔记列表）
- `/notes` - 笔记列表
- `/notes/new` - 创建笔记
- `/notes/{id}/edit` - 编辑笔记
- `/diary` - 日记列表
- `/diary/new` - 创建日记
- `/diary/{id}/edit` - 编辑日记
- `/collections` - 收藏列表
- `/collections/new` - 添加收藏
- `/collections/{id}/edit` - 编辑收藏
- `/tags` - 标签管理
- `/search` - 搜索结果
- `/settings` - 设置（主题、导出）

## 项目结构

```
personal-knowledge/
├── backend/                # FastAPI 后端
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py          # 入口点
│   │   ├── database.py      # 数据库连接
│   │   ├── models.py       # SQLAlchemy 模型
│   │   ├── schemas.py      # Pydantic 模式
│   │   ├── auth.py         # 认证
│   │   ├── crud/           # CRUD 操作
│   │   │   ├── __init__.py
│   │   │   ├── notes.py
│   │   │   ├── diary.py
│   │   │   ├── collections.py
│   │   │   └── tags.py
│   │   └── api/            # API 路由
│   │       ├── __init__.py
│   │       ├── auth.py
│   │       ├── notes.py
│   │       ├── diary.py
│   │       ├── collections.py
│   │       └── tags.py
│   ├── requirements.txt
│   └── .env.example        # 环境变量示例
├── frontend/               # React 前端
│   ├── src/
│   │   ├── components/      # 共用组件
│   │   ├── pages/           # 页面组件
│   │   ├── hooks/           # React hooks
│   │   ├── services/        # API 调用
│   │   ├── utils/           # 工具函数
│   │   ├── types/           # TypeScript 类型定义
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── index.html
├── docker-compose.yml       # Docker Compose 配置
├── Dockerfile.backend
├── Dockerfile.frontend
├── .gitignore
└── README.md               # 项目说明、部署指南
```

## 设计自检

✅ 所有需求都已覆盖  
✅ 没有模糊不清的需求  
✅ 范围适合单次实现计划（不算太大，可以一次完成）  
✅ 模块划分清晰，职责明确  
✅ 架构符合设计原则  
✅ 数据模型关系清晰  
✅ 满足"全方位个人信息管理"的原始需求

---

**设计完成** - 等待用户审核，审核通过后进入 `writing-plans` 阶段生成实现计划。
