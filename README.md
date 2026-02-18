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
