# 纯本地化 AI API 中转池 (Local AI API Pool) 开发计划

## 📝 项目概述
本项目是一个基于 **Electron + Vue 3 + Vite** 手动搭建的纯本地 AI API网关与中转客户端。
**核心目标**：在不依赖任何云端服务器的前提下，接管本地客户端（如 NextChat）的 API 请求，通过本地科学上网代理（如 Clash）统一转发至海外大模型，并提供多渠道 Key 轮询、本地对话 UI 以及语音输入功能。

**技术栈**：
- **前端 (Renderer)**: Vue 3 + Vite + TailwindCSS
- **后端 (Main)**: Node.js (Electron 主进程) + Express/Hono
- **数据库**: `better-sqlite3`
- **构建工具**: 原生配置 + `electron-builder`

---

## 📂 阶段一：基础架构与代理接管 (第 1 周)

**目标**：手动完成主从进程解耦，跑通双端热更新，并解决 Node.js 层的网络出海问题。

- [ ] **1. 初始化纯净项目**
  - 执行 `npm init -y`，安装 `electron`, `vue`, `vite`, `@vitejs/plugin-vue`。
  - 建立标准的三层目录结构：`src/main`, `src/preload`, `src/renderer`。
- [ ] **2. 配置双端联调环境**
  - 编写 `vite.config.js` 将根目录设为 `src/renderer`，固定端口 `5173`。
  - 编写 `src/main/index.js`，开发环境下加载 `http://localhost:5173`，生产环境加载打包后的 `index.html`。
  - 配置 `package.json` 脚本，使用 `concurrently` 和 `cross-env` 实现一键双端启动 (`npm run dev`)。
- [ ] **3. 建立安全通信桥梁 (Preload)**
  - 使用 `contextBridge` 在 `preload/index.js` 中暴露全局 API，实现 Vue 到 Electron 主进程的安全 IPC 通信。
- [ ] **4. 配置全局网络代理**
  - 引入 `https-proxy-agent`。
  - 允许在 UI 端输入本地代理端口（如 `http://127.0.0.1:7890`），并使其在主进程发起的所有请求中生效。

---

## 🖧 阶段二：本地 API 网关与中转 (第 2 周)

**目标**：把 Electron 主进程变成一个高性能的反向代理服务器。

- [ ] **1. 启动本地 Web 服务**
  - 在主进程引入 `Express` 或 `Hono`，默认监听 `3001` 端口。
  - 开启全局跨域 (CORS)，允许 `*` 来源，彻底解放本地其它 AI 客户端的调用。
- [ ] **2. 拦截与协议转换**
  - 编写路由拦截标准的 `/v1/chat/completions` 请求。
  - 解析请求体中的 `model` 字段，准备进行目标渠道的映射。
- [ ] **3. 攻坚流式透传 (SSE)**
  - 使用 `axios` (设置 `responseType: 'stream'`) 或原生 `fetch` 携带 Agent 请求远端。
  - 接收到远端 Stream 后，立即通过 `pipe` 管道流向本地 HTTP 响应对象 (`res`)，实现无延迟打字机效果。

---

## 🗄️ 阶段三：渠道管理与 SQLite 接入 (第 3 周)

**目标**：实现本地化的数据持久化，打造一个真正的“API 池”。

- [ ] **1. 编译与接入 SQLite**
  - 安装 `better-sqlite3` 及 `electron-rebuild`。
  - 执行重新编译，确保原生 C++ 模块与当前 Electron 的 Node ABI 版本匹配。
- [ ] **2. 设计数据库表结构**
  - 建立 `channels` 表：包含 `id`, `name`, `base_url`, `api_key`, `models` (支持的模型), `weight` (权重), `status` (状态)。
- [ ] **3. 开发渠道配置面板 (Vue)**
  - 实现渠道的 CRUD（增删改查）界面。
  - 支持一键测试当前渠道的连通性和延迟。
- [ ] **4. 动态路由与负载均衡**
  - 主进程网关收到请求后，根据请求的模型查询 SQLite，过滤出可用的 Key。
  - 实现基础的轮询（Round Robin）或随机分发策略。

---

## 🎤 阶段四：语音输入与录制 (第 4 周)

**目标**：为聊天界面集成高质量的 STT (Speech to Text) 语音转文字体验。

- [ ] **1. UI 交互设计**
  - 在输入框旁添加“按住说话”按钮，点击/长按时显示录音波形动画。
- [ ] **2. 浏览器音频流采集**
  - 调用 HTML5 `navigator.mediaDevices.getUserMedia` 获取麦克风权限。
  - 使用 `MediaRecorder` 采集音频并导出为 `WebM` 或 `WAV` 格式的 Blob。
- [ ] **3. 代理上传与识别**
  - 前端将音频文件通过 IPC 传递给主进程（或直接发给本地 `3001` 网关）。
  - 主进程通过配置好的 `https-proxy-agent` 转发至 OpenAI Whisper API (`/v1/audio/transcriptions`)。
- [ ] **4. 文本回填**
  - 接收到返回的文本后，自动回填至前端聊天的输入框中。

---

## 📦 阶段五：系统级体验打磨与打包 (第 5 周)

**目标**：完成 Windows 桌面端的原生体验优化，输出最终安装包。

- [ ] **1. 沉浸式 UI 适配**
  - 将窗口配置为无边框模式 (`frame: false`)。
  - 在 Vue 中实现自定义的顶部标题栏，添加 `-webkit-app-region: drag` 实现窗口拖拽。
  - 自定义最小化、最大化和关闭按钮。
- [ ] **2. 后台驻留与开机自启**
  - 引入 Electron `Tray` 模块，点击关闭时隐藏至系统托盘，确保本地 `3001` 服务不中断。
  - 托盘右键菜单增加：“复制中转地址”、“偏好设置”、“彻底退出”等快捷项。
- [ ] **3. 生产打包发布**
  - 配置 `electron-builder`，指定应用图标 (`.ico`)。
  - 在 `package.json` 的 build 节点中配置好 `better-sqlite3` 的原生模块打包路径。
  - 打包输出免安装绿色版及 `.exe` 标准安装包。