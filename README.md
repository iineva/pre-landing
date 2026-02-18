# pre-landing

React + Vite 的预下载落地页模板，包含：

- 访问页面统计（曝光）
- 悬浮下载按钮点击统计
- 点击下载后跳转手机号登记页
- 国内默认接百度统计，国外默认接 Google Analytics

## 启动

```bash
npm install
npm run dev
```

## 环境变量

复制 `.env.example` 为 `.env` 并填写：

- `VITE_BAIDU_HM_ID`
- `VITE_GA_MEASUREMENT_ID`

## 地区判断规则

- 时区为 `Asia/Shanghai` 或语言为 `zh-CN`：使用百度统计
- 其他情况：使用 Google Analytics

## GitHub Actions 自动部署到阿里云 OSS

项目根目录已提供 `.github/workflows/deploy-oss.yml`，当 `main` 分支有新提交时会自动：

- 安装依赖并构建 `dist/`
- 使用 `ossutil` 同步到 OSS（包含 `--delete`，会删除 OSS 中多余文件）

请在 GitHub 仓库 `Settings > Secrets and variables > Actions` 中添加以下 Repository secrets：

- `OSS_BUCKET`：Bucket 名称（不带 `oss://`）
- `OSS_ENDPOINT`：OSS Endpoint，例如 `oss-cn-hangzhou.aliyuncs.com`
- `OSS_ACCESS_KEY_ID`
- `OSS_ACCESS_KEY_SECRET`
- `OSS_PATH`：可选，部署到 Bucket 的子目录，例如 `landing/prod`
