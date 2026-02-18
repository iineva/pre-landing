const STORAGE_KEY = "ui_language";

export const LANG_OPTIONS = [
  { code: "en", label: "English" },
  { code: "zh-CN", label: "简体中文" },
  { code: "zh-TW", label: "繁體中文" }
];

export const copy = {
  "zh-CN": {
    eyebrow: "NEXT-GEN AI ASSISTANT",
    heroTitle: "AI 助理 App 已就绪，现在就能下载使用",
    heroSubtitle:
      "把会议纪要、日程安排、内容写作和任务推进统一到一个入口。打开即用，跨设备同步，稳定服务真实工作流。",
    heroCta: "立即下载",
    heroMainAlt: "AI 助理主视觉界面",
    heroMobileAlt: "AI 助理移动端界面预览",
    heroWorkflowAlt: "AI 助理任务流程可视化预览",
    feature1Title: "智能日程引擎",
    feature1Desc: "自动整合 IM、邮件和日历，识别冲突并给出最优安排建议。",
    feature2Title: "多模态工作台",
    feature2Desc: "语音、文字、图片混合输入，跨设备上下文连续，不丢历史状态。",
    feature3Title: "可信执行闭环",
    feature3Desc: "从“想法”到“完成”全程可追踪，每一步都能回看和复盘。",
    floatingCta: "下载 AI 助理",
    registerTitleCn: "提交手机号",
    registerTitleGlobal: "提交邮箱",
    registerDescCn: "提交手机号后，你将优先获得新功能和版本更新的提前体验资格。",
    registerDescGlobal: "提交邮箱后，你将优先获得新功能和版本更新的提前体验资格。",
    registerLabelCn: "手机号",
    registerLabelGlobal: "邮箱",
    registerPlaceholderCn: "请输入手机号",
    registerPlaceholderGlobal: "请输入邮箱",
    registerButtonCn: "提交手机号",
    registerButtonGlobal: "提交邮箱",
    registerSuccessCn: "提交成功，你已进入提前体验通知名单。",
    registerSuccessGlobal: "提交成功，你已进入提前体验通知名单。",
    backHome: "返回首页"
  },
  "zh-TW": {
    eyebrow: "NEXT-GEN AI ASSISTANT",
    heroTitle: "AI 助理 App 已準備完成，現在即可下載使用",
    heroSubtitle:
      "把會議紀要、行程安排、內容撰寫與任務推進整合到同一入口。開啟即用，跨裝置同步，穩定服務真實工作流程。",
    heroCta: "立即下載",
    heroMainAlt: "AI 助理主視覺介面",
    heroMobileAlt: "AI 助理行動端介面預覽",
    heroWorkflowAlt: "AI 助理任務流程視覺化預覽",
    feature1Title: "智慧行程引擎",
    feature1Desc: "自動整合 IM、郵件與行事曆，辨識衝突並提供最佳安排建議。",
    feature2Title: "多模態工作台",
    feature2Desc: "語音、文字、圖片混合輸入，跨裝置上下文連續，不遺失歷史狀態。",
    feature3Title: "可信執行閉環",
    feature3Desc: "從「想法」到「完成」全程可追蹤，每一步都能回看與復盤。",
    floatingCta: "下載 AI 助理",
    registerTitleCn: "提交手機號",
    registerTitleGlobal: "提交電子郵件",
    registerDescCn: "提交手機號後，你將優先取得新功能與版本更新的搶先體驗資格。",
    registerDescGlobal: "提交電子郵件後，你將優先取得新功能與版本更新的搶先體驗資格。",
    registerLabelCn: "手機號",
    registerLabelGlobal: "電子郵件",
    registerPlaceholderCn: "請輸入手機號",
    registerPlaceholderGlobal: "請輸入電子郵件",
    registerButtonCn: "提交手機號",
    registerButtonGlobal: "提交電子郵件",
    registerSuccessCn: "提交成功，你已加入搶先體驗通知名單。",
    registerSuccessGlobal: "提交成功，你已加入搶先體驗通知名單。",
    backHome: "返回首頁"
  },
  en: {
    eyebrow: "NEXT-GEN AI ASSISTANT",
    heroTitle: "The AI Assistant App Is Ready. Download It Now.",
    heroSubtitle:
      "Unify meetings, scheduling, writing, and execution in one workspace. Launch instantly, sync across devices, and run your real workflow with confidence.",
    heroCta: "Download Now",
    heroMainAlt: "AI assistant app main visual",
    heroMobileAlt: "AI assistant mobile interface preview",
    heroWorkflowAlt: "AI assistant workflow preview",
    feature1Title: "Smart Scheduling Engine",
    feature1Desc: "Sync IM, email, and calendars automatically, detect conflicts, and get the best schedule suggestions.",
    feature2Title: "Multimodal Workspace",
    feature2Desc: "Use voice, text, and images together with seamless context across devices.",
    feature3Title: "Reliable Execution Loop",
    feature3Desc: "Track every step from idea to completion with clear history and replay.",
    floatingCta: "Download AI Assistant",
    registerTitleCn: "Submit Your Phone",
    registerTitleGlobal: "Submit Your Email",
    registerDescCn: "Submit your phone number to get early access to new features and upcoming releases.",
    registerDescGlobal: "Submit your email to get early access to new features and upcoming releases.",
    registerLabelCn: "Phone Number",
    registerLabelGlobal: "Email",
    registerPlaceholderCn: "Enter your phone number",
    registerPlaceholderGlobal: "Enter your email",
    registerButtonCn: "Submit Phone",
    registerButtonGlobal: "Submit Email",
    registerSuccessCn: "Submitted. You are on the early access list.",
    registerSuccessGlobal: "Submitted. You are on the early access list.",
    backHome: "Back to Home"
  }
};

function normalizeLanguage(value) {
  const raw = String(value || "").toLowerCase();
  if (raw.startsWith("zh-tw") || raw.startsWith("zh-hk") || raw.startsWith("zh-mo")) {
    return "zh-TW";
  }
  if (raw.startsWith("zh")) {
    return "zh-CN";
  }
  return "en";
}

export function getInitialLanguage() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && copy[stored]) {
    return stored;
  }

  const first = navigator.languages?.[0] || navigator.language;
  return normalizeLanguage(first);
}

export function persistLanguage(language) {
  localStorage.setItem(STORAGE_KEY, language);
}
