# 模組 01：Kiro Power 安裝與 MCP 連線

[← 返回主目錄](../README.md)

> 📍 遊戲 PM 時間軸：**企劃發想（工具設定）**

| 預估時間 | 難度等級 | 前置模組 |
|----------|----------|----------|
| 25 分鐘  | 🟢 初級  | [00 - 環境前置準備](00-prerequisites.md) |

## 學習目標

- 在 Kiro IDE 中安裝 kiro-unity-accelerator Power
- 在 Unity Editor 中安裝 unity-mcp 套件
- 設定 MCP Server 連線參數並驗證連線成功
- 安裝 Auto-Guidance Hook 啟用情境感知導引
- 理解 Developer → AI Layer → MCP Protocol → Unity Editor 的通訊架構

---

## 通訊架構概覽

在開始安裝之前，先了解整體通訊架構。Kiro Power 將你的自然語言指令轉化為 Unity Editor 可執行的操作：

```mermaid
sequenceDiagram
    participant D as 👨‍💻 Developer
    participant A as 🤖 AI Layer (Kiro IDE)
    participant M as 🔌 MCP Protocol
    participant U as 🎮 Unity Editor

    D->>A: 自然語言指令
    Note over A: 意圖理解與規劃
    A->>M: MCP 工具呼叫
    Note over M: 協議轉換與路由
    M->>U: Unity API 操作
    Note over U: 執行場景/資源操作
    U-->>M: 執行結果回傳
    M-->>A: 結果摘要
    A-->>D: 自然語言回覆
```

**架構說明：**

| 層級 | 角色 | 說明 |
|------|------|------|
| Developer | 輸入層 | 以自然語言描述需求，無需記憶 API 或指令語法 |
| AI Layer | 意圖理解與規劃 | Kiro IDE 中的 AI 助手，解析意圖並規劃執行步驟 |
| MCP Protocol | 通訊橋樑 | Model Context Protocol，標準化 AI 與工具間的通訊 |
| Unity Editor | 執行層 | 接收 MCP 指令，執行實際的場景建構、資源管理等操作 |

---

## 步驟 1：安裝 Kiro Power（kiro-unity-accelerator）

**目標：** 在 Kiro IDE 中安裝 Unity 開發專用的 Power 擴充模組。

**操作指引：**

1. 開啟 Kiro IDE
2. 點擊左側邊欄的 **Powers** 圖示（閃電符號）開啟 Powers 面板
3. 在 Powers 面板中點擊 **「+」（新增）** 按鈕
4. 選擇 **「Custom Power」**
5. 在名稱欄位輸入：`kiro-unreal-accelerator`（系統會自動識別為 kiro-unity-accelerator）
6. 或直接搜尋 `kiro-unity-accelerator` 並點擊安裝

> 💡 **提示：** kiro-unity-accelerator Power 包含 40+ 個 Unity 開發工具與 14 個領域知識導引檔案，安裝後即可透過自然語言操控 Unity Editor。

**驗證安裝成功：**

在 Powers 面板中確認 `kiro-unity-accelerator` 顯示為已安裝狀態，且狀態指示燈為綠色。

---

## 步驟 2：在 Unity Editor 安裝 unity-mcp 套件

**目標：** 在 Unity Editor 中安裝 MCP 通訊套件，使 Unity 能接收來自 Kiro IDE 的指令。

**操作指引：**

1. 開啟 Unity Editor（確保已開啟你的遊戲專案）
2. 從選單列選擇 **Window → Package Manager**
3. 在 Package Manager 視窗左上角，點擊 **「+」** 按鈕
4. 選擇 **「Add package from git URL...」**
5. 貼入以下 Git URL：

```
https://github.com/CoplayDev/unity-mcp.git?path=/MCPForUnity#main
```

6. 點擊 **「Add」** 按鈕，等待安裝完成
7. 安裝完成後，從選單列選擇 **Window → MCP for Unity** 開啟 MCP 控制視窗

**驗證安裝成功：**

- Package Manager 中顯示 `MCP for Unity` 套件已安裝
- 選單列出現 **Window → MCP for Unity** 選項
- MCP for Unity 視窗可正常開啟，顯示伺服器狀態

---

## 步驟 3：設定 MCP Server 連線

**目標：** 建立 Kiro IDE 與 Unity Editor 之間的 MCP 通訊連線。

### 3.1 啟動 Unity MCP Server

1. 在 Unity Editor 中開啟 **Window → MCP for Unity**
2. 確認 MCP Server 狀態為 **Running**（預設使用 Port 8080）
3. 若未自動啟動，點擊 **Start Server** 按鈕

### 3.2 設定 mcp.json

在你的專案根目錄建立 `.kiro/settings/mcp.json` 檔案。根據你的環境選擇以下其中一種模式：

#### HTTP 模式（推薦）

**檔案路徑：** `.kiro/settings/mcp.json`

建立此檔案並貼入以下完整內容：

```json
{
  "mcpServers": {
    "unity-mcp": {
      "type": "http",
      "url": "http://localhost:8080/message"
    }
  }
}
```

#### stdio 模式

若你的環境不支援 HTTP 模式，可使用 stdio 模式。

**檔案路徑：** `.kiro/settings/mcp.json`

建立此檔案並貼入以下完整內容：

```json
{
  "mcpServers": {
    "unity-mcp": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "unity-mcp-server"]
    }
  }
}
```

> 💡 **提示：** HTTP 模式為推薦設定，連線更穩定且延遲較低。stdio 模式適用於無法使用 HTTP 的特殊環境。

---

## 步驟 4：驗證 MCP 連線

**目標：** 確認 Kiro IDE 與 Unity Editor 之間的 MCP 通訊正常運作。

**操作指引：**

1. 確認 Unity Editor 已開啟且 MCP Server 狀態為 Running
2. 在 Kiro IDE 中開啟聊天面板
3. 複製以下指令貼入 Kiro IDE：

```
列出目前 Unity 場景中的所有 GameObject
```

**預期結果：**

- Kiro IDE 回覆目前場景中的 GameObject 清單
- 若場景為空，應回覆類似「目前場景中有以下物件：Main Camera、Directional Light」的預設物件列表
- Unity Editor 的 MCP for Unity 視窗顯示收到請求的日誌

> ⚠️ **注意：** 若連線失敗，請先確認 Unity Editor 的 MCP Server 狀態為 Running，並檢查 mcp.json 設定是否正確。

---

## 步驟 5：安裝 Auto-Guidance Hook

**目標：** 安裝自動導引 Hook，使 Kiro IDE 在操作 Unity 時自動載入情境感知的開發指引。

**操作指引：**

1. 在專案根目錄建立 `.kiro/hooks/` 資料夾（若不存在）
2. 建立 Hook 檔案

**檔案路徑：** `.kiro/hooks/unity-auto-guidance.md`

建立此檔案並貼入以下完整內容：

```markdown
---
name: Unity Auto-Guidance
description: 在操作 Unity 相關任務時自動載入領域知識導引
event: preToolUse
toolTypes: ".*unity.*"
hookAction: askAgent
---

你正在協助使用者透過 MCP 操作 Unity Editor。請遵循以下指引：

1. 優先使用 Kiro Power 提供的 Unity MCP 工具
2. 操作前確認 Unity Editor 已開啟且 MCP Server 正在運行
3. 每次操作後回報執行結果摘要
4. 若操作失敗，提供可能的原因與替代方案
5. 遵循 Unity 最佳實踐：合理的 GameObject 命名、適當的層級結構、效能考量
```

**Hook 行為說明：**

| 設定項 | 值 | 說明 |
|--------|-----|------|
| event | preToolUse | 在工具呼叫前觸發 |
| toolTypes | `.*unity.*` | 匹配所有包含 "unity" 的工具名稱 |
| hookAction | askAgent | 將指引注入 AI 上下文 |

安裝完成後，每當你在 Kiro IDE 中使用 Unity 相關工具時，Hook 會自動載入上述指引，確保 AI 助手遵循最佳實踐。

---

## 故障排除

<details>
<summary>❌ Port 8080 被佔用</summary>

**問題：** 啟動 MCP Server 時顯示 Port 8080 已被其他程式佔用。

**原因：** 其他應用程式（如 Web 伺服器、其他開發工具）正在使用 Port 8080。

**解決方案：**

1. 找出佔用 Port 的程式：

   Windows：
   ```bash
   netstat -ano | findstr :8080
   ```

   macOS：
   ```bash
   lsof -i :8080
   ```

2. 終止佔用程式，或在 Unity MCP for Unity 視窗中更改 Server Port（例如改為 8081）

3. 若更改了 Port，同步更新 mcp.json 中的 URL：

   ```json
   {
     "mcpServers": {
       "unity-mcp": {
         "type": "http",
         "url": "http://localhost:8081/message"
       }
     }
   }
   ```

</details>

<details>
<summary>❌ Unity Editor 未開啟 MCP Window</summary>

**問題：** 在選單列找不到 Window → MCP for Unity 選項。

**原因：** unity-mcp 套件未正確安裝，或安裝後未重新載入。

**解決方案：**

1. 確認 Package Manager 中 `MCP for Unity` 顯示為已安裝
2. 若未顯示，重新執行安裝步驟：
   - Window → Package Manager → + → Add package from git URL
   - 貼入：
     ```
     https://github.com/CoplayDev/unity-mcp.git?path=/MCPForUnity#main
     ```
3. 安裝完成後，嘗試重新啟動 Unity Editor
4. 重啟後再次檢查 Window 選單是否出現 MCP for Unity 選項

</details>

<details>
<summary>❌ mcp.json 格式錯誤</summary>

**問題：** Kiro IDE 無法讀取 mcp.json，顯示設定檔格式錯誤。

**原因：** JSON 格式不正確（常見：多餘逗號、缺少引號、編碼問題）。

**解決方案：**

1. 確認檔案路徑正確：`.kiro/settings/mcp.json`

2. 使用以下完整正確的 JSON 內容覆蓋檔案：

   ```json
   {
     "mcpServers": {
       "unity-mcp": {
         "type": "http",
         "url": "http://localhost:8080/message"
       }
     }
   }
   ```

3. 確認檔案編碼為 UTF-8（無 BOM）

4. 可使用以下指令驗證 JSON 格式是否正確：

   ```bash
   node -e "console.log(JSON.parse(require('fs').readFileSync('.kiro/settings/mcp.json','utf8')))"
   ```

   若輸出 JSON 物件內容表示格式正確；若顯示 SyntaxError 表示格式有誤。

</details>

---

## 自我檢核清單

完成本模組後，請確認以下項目：

- [ ] Kiro IDE 的 Powers 面板顯示 kiro-unity-accelerator 已安裝
- [ ] Unity Editor 的 Package Manager 顯示 MCP for Unity 已安裝
- [ ] Unity Editor 可開啟 Window → MCP for Unity 視窗
- [ ] MCP Server 狀態為 Running
- [ ] `.kiro/settings/mcp.json` 檔案已建立且格式正確
- [ ] 在 Kiro IDE 輸入測試指令後可收到 Unity 場景資訊回覆
- [ ] `.kiro/hooks/unity-auto-guidance.md` Hook 檔案已建立
- [ ] 理解 Developer → AI Layer → MCP Protocol → Unity Editor 的通訊流程

---

## 導航

[← 上一模組：環境前置準備](00-prerequisites.md) | [返回主目錄](../README.md) | [下一模組：情境導入 — 遊戲 PM 角色 →](02-game-pm-scenario.md)
