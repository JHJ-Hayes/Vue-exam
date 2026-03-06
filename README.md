# Vue 測驗準備專案（vue-exam）

前端面試測驗用 Vue 3 專案，串接水星工程面試 API，實作登入與帳號 CRUD。

- **API 文件**：<https://api-frontend-interview-server.metcfire.com.tw/api-docs>
- **API 基底**：`https://api-frontend-interview-server.metcfire.com.tw`

## 技術與結構

- **技術**：Vue 3（Composition API、`<script setup>`）、Vite、TypeScript、Vue Router、Pinia、Axios、Tailwind CSS
- **路由**：`/login` 登入 → `/` 首頁、`/data` 帳號列表（需登入）
- **身份**：請求需帶 Header `interviewerName`；登入頁輸入的電子郵件會作為身份存入 Pinia + localStorage，API client 會自動帶上

### 專案結構

```
src/
├── api/          # client（baseURL、interviewerName 攔截器）、accounts（CRUD）
├── components/   # AppCard、FormInput、AccountListItem、LoadingSpinner
├── composables/  # useLoginForm、useAccountList
├── router/       # 路由與 requiresAuth / requiresGuest 守衛
├── stores/       # auth（interviewerName、login、logout）
├── types/        # RoleLevel、AccountStatus、Account、AccountFormDto、ApiStatus
└── views/        # LoginView、HomeView、DataView
```

## 環境變數（選填）

專案根目錄 `.env`：

- `VITE_API_BASE_URL` — API 基底網址（未設則用上述預設）
- `VITE_INTERVIEWER_NAME` — 身份名稱（未設則用登入頁輸入的電子郵件，存於 localStorage）

## 啟動

```bash
npm install
npm run dev
```

瀏覽器開啟終端顯示的網址（通常為 http://localhost:5173）。首次使用請在登入頁輸入電子郵件與密碼，送出後即帶入 `interviewerName` 並可呼叫 API。

**指令**：`npm run dev` 開發 · `npm run build` 建置 · `npm run preview` 預覽建置結果
