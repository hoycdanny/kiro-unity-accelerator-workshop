# 實作練習 — 使用 AI 進行 Build 與品質檢查

[← 返回主目錄](../README.md)

> 📍 遊戲 PM 時間軸：**建置驗收**

| 預估時間 | 難度等級 | 前置模組 |
|----------|----------|----------|
| 30 分鐘 | 🔴 進階 | [07 - 實作練習 — 資源管理](07-exercise-assets.md) |

## 學習目標

- 學會使用自然語言觸發 Unity Build 流程
- 掌握指定目標平台（Windows/macOS/WebGL）的 Build 參數設定
- 學會使用 AI 進行程式碼品質分析（未使用變數偵測、命名規範檢查）
- 學會使用 AI 進行效能瓶頸檢查（Draw Call 分析、記憶體使用量）
- 學會使用 Profiler 整合讀取效能數據並進行自動化優化
- 學會透過 AI 輔助診斷與修復常見 Build 錯誤

---

## 練習概覽

本模組涵蓋遊戲開發的最後一哩路：建置與品質檢查。你將以遊戲 PM 的角色，使用自然語言指揮 AI 完成以下工作：

| 練習 | 主題 | 說明 |
|------|------|------|
| 練習 1 | Build 觸發與平台設定 | 使用自然語言觸發 Unity Build，指定目標平台與輸出路徑 |
| 練習 2 | 程式碼品質分析 | 偵測未使用變數、檢查命名規範 |
| 練習 3 | 效能瓶頸檢查 | 分析 Draw Call 數量、檢視記憶體使用量 |
| 練習 3.5 | Profiler 整合效能分析 | 讀取 Profiler 數據、自動化效能優化 |
| 練習 4 | Build 錯誤診斷與修復 | AI 輔助診斷腳本編譯錯誤並提供修復方案 |
| 練習 5 | Quality Gate 驗收 | 依完成定義逐項驗證遊戲是否達到生產品質 |

---

## 練習 1：使用自然語言觸發 Unity Build

### 步驟 1：觸發 Windows 平台 Build

**目標：** 使用自然語言指定目標平台為 Windows，觸發 Unity Build 流程。

**操作指引：**
1. 確認 Unity Editor 已開啟 2D 貪食蛇遊戲專案
2. 確認 Kiro IDE 與 Unity MCP 連線正常
3. 在 Kiro IDE 聊天面板中貼入以下指令

**複製以下指令貼入 Kiro IDE：**

```
請幫我建置 2D 貪食蛇遊戲專案。目標平台為 Windows (StandaloneWindows64)，場景清單包含 Assets/Scenes/GameScene.unity，輸出路徑設定為 Builds/Windows/SnakeGame.exe，使用 Development Build 模式以便後續除錯。
```

**預期結果：**
- Kiro 透過 MCP 呼叫 Unity Editor 的 Build Pipeline
- Build 參數設定為：
  - Target: `StandaloneWindows64`
  - Scenes: `Assets/Scenes/GameScene.unity`
  - Output: `Builds/Windows/SnakeGame.exe`
  - Options: `Development`
- 建置完成後，`Builds/Windows/` 資料夾中出現 `SnakeGame.exe` 與相關 DLL 檔案
- Kiro IDE 顯示建置成功的結果摘要，包含建置時間與輸出檔案大小

<details>
<summary>故障排除</summary>

| 問題 | 原因 | 解決方案 |
|------|------|----------|
| Build 指令無回應 | MCP 連線中斷 | 確認 Unity Editor 的 MCP Window 顯示 Connected 狀態 |
| 找不到場景檔案 | 場景路徑錯誤 | 確認 `Assets/Scenes/GameScene.unity` 存在，或調整為實際場景路徑 |
| Build 目標平台不可用 | 未安裝對應平台模組 | 在 Unity Hub 中為目前版本安裝 Windows Build Support 模組 |

</details>

### 步驟 2：觸發 WebGL 平台 Build

**目標：** 切換目標平台為 WebGL，體驗跨平台建置的便利性。

**複製以下指令貼入 Kiro IDE：**

```
請將 2D 貪食蛇遊戲建置為 WebGL 版本。場景清單同樣使用 Assets/Scenes/GameScene.unity，輸出路徑設定為 Builds/WebGL/SnakeGame，啟用 Compression Format 為 Gzip 以減少下載大小。
```

**預期結果：**
- Build 參數設定為：
  - Target: `WebGL`
  - Scenes: `Assets/Scenes/GameScene.unity`
  - Output: `Builds/WebGL/SnakeGame`
  - Compression: `Gzip`
- 建置完成後，`Builds/WebGL/SnakeGame/` 資料夾中出現 `index.html`、`Build/` 資料夾（含 `.wasm.gz` 與 `.data.gz` 檔案）
- WebGL 建置時間通常較 Windows 長（約 2-5 分鐘），請耐心等待

<details>
<summary>故障排除</summary>

| 問題 | 原因 | 解決方案 |
|------|------|----------|
| WebGL 建置失敗 | 未安裝 WebGL Build Support | 在 Unity Hub 中安裝 WebGL Build Support 模組 |
| 建置時間過長 | WebGL 需要 IL2CPP 編譯 | 這是正常現象，首次建置約需 3-5 分鐘 |
| 執行時畫面空白 | 瀏覽器不支援 WebGL 2.0 | 使用 Chrome 或 Firefox 最新版本開啟 index.html |

</details>

### 步驟 3：觸發 macOS 平台 Build

**目標：** 指定 macOS 為目標平台進行建置。

**複製以下指令貼入 Kiro IDE：**

```
請將 2D 貪食蛇遊戲建置為 macOS 版本。目標平台設定為 StandaloneOSX，場景清單使用 Assets/Scenes/GameScene.unity，輸出路徑設定為 Builds/macOS/SnakeGame.app，架構選擇 Apple Silicon (ARM64)。
```

**預期結果：**
- Build 參數設定為：
  - Target: `StandaloneOSX`
  - Scenes: `Assets/Scenes/GameScene.unity`
  - Output: `Builds/macOS/SnakeGame.app`
  - Architecture: `ARM64`
- 建置完成後，`Builds/macOS/` 資料夾中出現 `SnakeGame.app` 應用程式套件

<details>
<summary>故障排除</summary>

| 問題 | 原因 | 解決方案 |
|------|------|----------|
| macOS 平台不可用 | 未安裝 Mac Build Support | 在 Unity Hub 中安裝 Mac Build Support (Mono) 模組 |
| 架構選項無效 | Unity 版本不支援 ARM64 | 確認使用 Unity 2021.2 以上版本，或改用 x64 架構 |

</details>

---

## 練習 2：程式碼品質分析

### 步驟 1：未使用變數偵測

**目標：** 使用 AI 掃描專案中的 C# 腳本，找出未使用的變數與欄位。

**複製以下指令貼入 Kiro IDE：**

```
請分析 2D 貪食蛇遊戲專案中所有 C# 腳本的程式碼品質。重點檢查以下項目：1) 宣告但從未使用的變數（包含私有欄位與區域變數），2) 已指派但從未讀取的變數。請列出每個問題的檔案名稱、行號與變數名稱，並提供移除建議。
```

**預期結果：**
- AI 掃描 `Assets/Scripts/` 資料夾下所有 `.cs` 檔案
- 回傳分析報告，格式類似：

```
程式碼品質分析報告 — 未使用變數偵測

📁 SnakeController.cs
  ⚠️ 第 12 行：私有欄位 `_previousDirection` 宣告後從未使用
  ⚠️ 第 45 行：區域變數 `tempPosition` 已指派但從未讀取

📁 FoodSpawner.cs
  ⚠️ 第 8 行：私有欄位 `_maxRetries` 宣告後從未使用

建議：移除上述未使用的變數可減少記憶體佔用並提升程式碼可讀性。
```

### 步驟 2：命名規範檢查

**目標：** 使用 AI 檢查專案中的 C# 腳本是否遵循 Unity 與 C# 命名規範。

**複製以下指令貼入 Kiro IDE：**

```
請檢查 2D 貪食蛇遊戲專案中所有 C# 腳本的命名規範。依據 C# 與 Unity 標準慣例檢查以下項目：1) 公開欄位應使用 camelCase，2) 私有欄位應使用 _camelCase 前綴底線，3) 方法名稱應使用 PascalCase，4) 常數應使用 UPPER_SNAKE_CASE 或 PascalCase。請列出不符合規範的項目並提供修正建議。
```

**預期結果：**
- AI 分析所有腳本的命名慣例
- 回傳分析報告，格式類似：

```
程式碼品質分析報告 — 命名規範檢查

📁 ScoreManager.cs
  ⚠️ 第 5 行：私有欄位 `score` 應改為 `_score`（加上底線前綴）
  ⚠️ 第 6 行：私有欄位 `highScore` 應改為 `_highScore`

📁 GameStateManager.cs
  ⚠️ 第 15 行：方法名稱 `changeState` 應改為 `ChangeState`（PascalCase）

📁 CollisionHandler.cs
  ✅ 所有命名符合規範

整體評分：85/100 — 主要問題為私有欄位缺少底線前綴
```

<details>
<summary>故障排除</summary>

| 問題 | 原因 | 解決方案 |
|------|------|----------|
| 分析結果為空 | Scripts 資料夾路徑不正確 | 確認腳本位於 `Assets/Scripts/` 資料夾中 |
| 分析時間過長 | 專案腳本數量過多 | 可指定特定資料夾進行分析，例如 `Assets/Scripts/Core/` |

</details>

---

## 練習 3：效能瓶頸檢查

### 步驟 1：Draw Call 分析

**目標：** 使用 AI 分析目前場景的 Draw Call 數量，找出可能的效能瓶頸。

**複製以下指令貼入 Kiro IDE：**

```
請分析目前 2D 貪食蛇遊戲場景的渲染效能。我需要知道：1) 目前場景的 Draw Call 總數，2) 哪些 GameObject 產生最多的 Draw Call，3) 是否有可以透過 Sprite Atlas 或批次處理（Batching）合併的 Draw Call。請提供具體的優化建議。
```

**預期結果：**
- AI 透過 MCP 查詢 Unity Editor 的渲染統計資訊
- 回傳分析報告，格式類似：

```
渲染效能分析報告 — Draw Call

📊 場景統計
  - Draw Call 總數：47
  - 批次處理後 Batches：23
  - SetPass Calls：8

🔍 Draw Call 來源分析
  - Snake Body Segments (×20)：20 Draw Calls — 使用相同 Sprite 但未啟用 GPU Instancing
  - Food Objects (×5)：5 Draw Calls — 可合併為 Sprite Atlas
  - UI Elements：12 Draw Calls — Canvas 未啟用批次處理
  - Background Grid：10 Draw Calls — 可合併為單一 Tilemap

💡 優化建議
  1. 將 Snake Body 與 Food 的 Sprite 打包為 Sprite Atlas，預估可減少 15 Draw Calls
  2. 啟用 Canvas 的 Batch Mode，預估可減少 8 Draw Calls
  3. 將背景格線改用 Tilemap 實作，可將 10 Draw Calls 降為 1
  
  優化後預估 Draw Call：47 → 24（減少 49%）
```

### 步驟 2：記憶體使用量檢視

**目標：** 使用 AI 檢視專案的記憶體使用狀況，找出可能的記憶體浪費。

**複製以下指令貼入 Kiro IDE：**

```
請分析 2D 貪食蛇遊戲專案的記憶體使用狀況。我需要知道：1) 目前載入的 Texture 總記憶體佔用，2) 是否有過大的 Texture（超過 512x512 的 2D 遊戲 Sprite），3) 是否有重複載入的資源，4) AudioClip 的記憶體佔用與壓縮設定是否合理。請提供記憶體優化建議。
```

**預期結果：**
- AI 透過 MCP 查詢 Unity Editor 的記憶體 Profiler 資訊
- 回傳分析報告，格式類似：

```
記憶體使用分析報告

📊 記憶體概覽
  - Texture 總佔用：12.4 MB
  - AudioClip 總佔用：3.2 MB
  - Mesh 總佔用：0.1 MB
  - 總計：15.7 MB

⚠️ 潛在問題
  1. Background.png (2048x2048) 佔用 16 MB — 2D 貪食蛇遊戲不需要如此高解析度
  2. EatSound.wav 未壓縮，佔用 2.8 MB — 建議改用 Vorbis 壓縮
  3. SnakeHead.png 與 SnakeHead_old.png 內容相似，疑似重複資源

💡 優化建議
  1. 將 Background.png 縮小至 512x512，預估節省 14 MB
  2. 將 EatSound.wav 壓縮格式改為 Vorbis (Quality 70%)，預估節省 2.5 MB
  3. 移除 SnakeHead_old.png 重複資源，節省 0.02 MB
  
  優化後預估記憶體：15.7 MB → 1.2 MB（減少 92%）
```

<details>
<summary>故障排除</summary>

| 問題 | 原因 | 解決方案 |
|------|------|----------|
| 無法取得記憶體資訊 | Profiler 未啟用 | 在 Unity Editor 中開啟 Window → Analysis → Profiler |
| Draw Call 數據為 0 | 場景未執行 | 需要在 Play Mode 下才能取得即時渲染統計 |
| 分析結果不完整 | MCP 權限不足 | 確認 Unity MCP 套件版本為最新，支援 Profiler API 存取 |

</details>

---

## 練習 3.5：Profiler 整合效能分析

### 步驟 1：使用自然語言讀取 Profiler 數據

**目標：** 使用自然語言透過 Kiro Power + MCP 啟動 Unity Profiler，執行遊戲並自動分析效能數據。

**複製以下指令貼入 Kiro IDE：**

```
請開啟 Unity Profiler，執行遊戲 5 秒鐘後暫停，然後分析 Profiler 數據。我需要知道：1) 平均 FPS，2) 每幀的 CPU 時間分佈（渲染、腳本、物理），3) GC Allocation 最高的前 3 個方法。請以表格形式呈現分析結果。
```

**預期結果：**
- Kiro 透過 MCP 開啟 Unity Profiler 視窗
- 自動進入 Play Mode 執行遊戲 5 秒後暫停
- 分析 Profiler 記錄的數據並回傳結構化報告，格式類似：

```
📊 Profiler 效能分析報告（5 秒取樣）

┌─────────────────────────────────────────┐
│ 基本效能指標                              │
├──────────────────┬──────────────────────┤
│ 平均 FPS         │ 142 fps              │
│ 最低 FPS         │ 98 fps               │
│ 平均幀時間       │ 7.04 ms              │
└──────────────────┴──────────────────────┘

┌─────────────────────────────────────────┐
│ CPU 時間分佈（每幀平均）                   │
├──────────────────┬──────────────────────┤
│ 渲染 (Rendering) │ 2.1 ms (29.8%)       │
│ 腳本 (Scripts)   │ 3.2 ms (45.5%)       │
│ 物理 (Physics)   │ 0.8 ms (11.4%)       │
│ 動畫 (Animation) │ 0.4 ms (5.7%)        │
│ 其他             │ 0.54 ms (7.6%)       │
└──────────────────┴──────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ GC Allocation 最高的前 3 個方法                           │
├────┬──────────────────────────┬─────────┬───────────────┤
│ #  │ 方法名稱                  │ 分配量   │ 呼叫次數/幀   │
├────┼──────────────────────────┼─────────┼───────────────┤
│ 1  │ SnakeController.Update() │ 1.2 KB  │ 1             │
│ 2  │ FoodSpawner.SpawnFood()  │ 0.8 KB  │ 0.2           │
│ 3  │ ScoreManager.UpdateUI()  │ 0.5 KB  │ 1             │
└────┴──────────────────────────┴─────────┴───────────────┘

⚠️ 注意：SnakeController.Update() 每幀產生 1.2 KB GC，
   建議檢查是否有字串拼接或 LINQ 操作。
```

---

### 步驟 2：使用自然語言進行自動化效能優化

**目標：** 根據 Profiler 分析結果，使用自然語言指揮 Kiro Power + MCP 自動執行效能優化操作。

**複製以下指令貼入 Kiro IDE：**

```
根據剛才的 Profiler 分析結果，請自動執行以下優化操作：1) 將所有使用相同 Sprite 的物件合併到一個 Sprite Atlas，2) 將頻繁 GC Allocation 的字串拼接改為 StringBuilder，3) 將 Update() 中的 GetComponent 呼叫改為快取引用。修改完成後重新執行 Profiler 比較優化前後的差異。
```

**預期結果：**
- Kiro 透過 MCP 執行以下優化操作：
  1. 建立 Sprite Atlas 並將相同 Sprite 的物件加入（減少 Draw Call）
  2. 修改腳本中的字串拼接為 `StringBuilder`（減少 GC Allocation）
  3. 將 `Update()` 中的 `GetComponent<T>()` 改為在 `Awake()` 或 `Start()` 中快取（減少每幀開銷）
- 重新執行 Profiler 取樣並回傳比較報告：

```
📊 效能優化前後比較

┌──────────────────┬──────────┬──────────┬──────────┐
│ 指標             │ 優化前    │ 優化後    │ 改善幅度  │
├──────────────────┼──────────┼──────────┼──────────┤
│ 平均 FPS         │ 142 fps  │ 165 fps  │ +16.2%   │
│ Draw Calls       │ 47       │ 28       │ -40.4%   │
│ GC Alloc/幀     │ 2.5 KB   │ 0.3 KB   │ -88.0%   │
│ 腳本 CPU 時間    │ 3.2 ms   │ 1.8 ms   │ -43.8%   │
└──────────────────┴──────────┴──────────┴──────────┘

✅ 所有優化已套用，效能顯著提升。
```

<details>
<summary>🔧 故障排除：Profiler 整合效能分析</summary>

| 問題 | 原因 | 解決方案 |
|------|------|----------|
| 「無法開啟 Profiler」 | MCP 不支援 Profiler 視窗操作 | 手動在 Unity Editor 中開啟 Window → Analysis → Profiler，再重新執行分析指令 |
| 「Play Mode 無法自動啟動」 | Unity Editor 有未儲存的場景變更 | 先儲存場景（Ctrl+S），再重新執行指令 |
| 「Profiler 數據為空」 | 取樣時間過短或遊戲未正常執行 | 確認場景中有可執行的遊戲邏輯，並將取樣時間延長至 10 秒 |
| 「Sprite Atlas 建立失敗」 | 專案未啟用 Sprite Atlas 功能 | 在 Edit → Project Settings → Editor 中啟用 Sprite Packer Mode |
| 「腳本修改後編譯錯誤」 | 自動修改引入了語法錯誤 | 請 AI 重新檢查修改後的腳本並修復編譯錯誤 |

</details>

---

## 練習 4：AI 輔助診斷與修復 Build 錯誤

### 情境：腳本編譯錯誤導致 Build 失敗

**目標：** 模擬一個常見的 Build 錯誤情境（腳本編譯錯誤），學習如何透過 AI 輔助診斷並修復。

**背景說明：**

假設在建置過程中遇到以下錯誤：
```
Build Failed
Assets/Scripts/SnakeController.cs(28,17): error CS0103: The name 'previousDirection' does not exist in the current context
Assets/Scripts/FoodSpawner.cs(15,9): error CS0246: The type or namespace name 'FoodData' could not be found
```

這是兩種常見的 Build 錯誤：
1. **變數未定義** — 使用了不存在的變數名稱（可能是重構後遺漏）
2. **缺少型別參照** — 引用了不存在的類別或命名空間

### 步驟 1：使用 AI 診斷 Build 錯誤

**複製以下指令貼入 Kiro IDE：**

```
我的 2D 貪食蛇遊戲專案 Build 失敗了，出現以下編譯錯誤：

1. Assets/Scripts/SnakeController.cs(28,17): error CS0103: The name 'previousDirection' does not exist in the current context
2. Assets/Scripts/FoodSpawner.cs(15,9): error CS0246: The type or namespace name 'FoodData' could not be found

請幫我分析這些錯誤的原因，並提供具體的修復方案。對於每個錯誤，請說明：1) 錯誤原因，2) 修復步驟，3) 修復後的程式碼片段。
```

**預期結果：**
- AI 分析錯誤訊息並提供診斷報告
- 回傳內容包含：

```
Build 錯誤診斷報告

❌ 錯誤 1：CS0103 — 變數名稱不存在
  📁 檔案：SnakeController.cs 第 28 行
  🔍 原因：變數 `previousDirection` 未在目前作用域中宣告。
           可能是重構時將欄位 `_previousDirection` 重新命名，
           但第 28 行仍使用舊名稱。
  🔧 修復：在 SnakeController 類別中加入欄位宣告，
           或將第 28 行的 `previousDirection` 改為正確的欄位名稱。

❌ 錯誤 2：CS0246 — 找不到型別
  📁 檔案：FoodSpawner.cs 第 15 行
  🔍 原因：引用了 `FoodData` 型別，但專案中不存在此類別定義。
           可能是忘記建立資料類別，或缺少對應的 using 陳述式。
  🔧 修復：建立 FoodData.cs 資料類別，或移除對此型別的引用。
```

### 步驟 2：使用 AI 自動修復錯誤

**複製以下指令貼入 Kiro IDE：**

```
請幫我修復剛才診斷的兩個 Build 錯誤：

1. 在 SnakeController.cs 中，請在類別頂部加入私有欄位 `private Vector2 _previousDirection;`，並將第 28 行的 `previousDirection` 改為 `_previousDirection`。

2. 在 Assets/Scripts/ 資料夾中建立 FoodData.cs，定義一個簡單的資料類別，包含 FoodType（enum）和 Points（int）兩個欄位，供 FoodSpawner 使用。

修復完成後，請重新執行 Build 確認錯誤已解決。
```

**預期結果：**
- AI 透過 MCP 修改 `SnakeController.cs`，加入欄位宣告並修正變數名稱
- AI 透過 MCP 建立 `FoodData.cs` 資料類別
- AI 重新觸發 Build 流程
- Build 成功完成，無編譯錯誤
- Kiro IDE 顯示修復摘要與建置成功訊息

<details>
<summary>故障排除</summary>

| 問題 | 原因 | 解決方案 |
|------|------|----------|
| 修復後仍有編譯錯誤 | 修復引入新的相依問題 | 請 AI 重新分析完整的錯誤清單，逐一修復 |
| AI 無法修改檔案 | MCP 寫入權限不足 | 確認 Unity MCP 套件已啟用 Script 編輯功能 |
| Build 成功但執行時崩潰 | 邏輯錯誤（非編譯錯誤） | 請 AI 檢查修復後的程式碼邏輯是否正確 |

</details>

---

## 練習 5：Quality Gate 驗收（完成定義）

「能 Build」不等於「品質達標」。本練習提供一組客觀的驗收門檻（Definition of Done），讓你在交付前逐項確認遊戲是否達到生產品質。這組指標直接對應模組 02 Reference Technical Spec 中的「成功指標」。

### 步驟 1：建置前 — Unity 常見陷阱複查

在進行 Quality Gate 驗收前，先用模組 04 的 [Unity 常見陷阱檢查清單](04-spec-design.md#步驟-56unity-常見陷阱檢查清單設計時查核)做最後複查，確保程式碼沒有引入經典陷阱：

- [ ] 全程使用 Input System，無 legacy `UnityEngine.Input`
- [ ] 無元件在 `Awake()` 存取 `GameManager.Instance`；訂閱皆採 SubscribeToGameManager 模式
- [ ] 所有按鍵觸發的狀態轉換都有狀態守衛
- [ ] 關鍵視覺參數硬編碼，且 ColorConfig 提供 `CreateDefault()` fallback
- [ ] 純邏輯位於 `SnakeGame.Core`，不相依 MonoBehaviour

複製以下指令貼入 Kiro IDE，請 AI 自動掃描這些陷阱：

```
請掃描 2D 貪食蛇遊戲專案，檢查是否存在以下 Unity 常見陷阱並逐項回報：1) 是否有使用 legacy UnityEngine.Input 的程式碼，2) 是否有元件在 Awake() 中存取 GameManager.Instance，3) 事件訂閱是否都先 -= 再 += 並在 OnEnable 與 Start 呼叫，4) 由按鍵觸發的狀態轉換是否都有狀態守衛，5) 關鍵視覺參數是否硬編碼且 ColorConfig 提供 CreateDefault fallback。請列出每個問題的檔案與行號，並提供修正建議。
```

### 步驟 2：Quality Gate 驗收清單

進入 Play Mode 並完整遊玩一輪，逐項勾選以下驗收指標。**全部通過才算達到完成定義。**

| # | 驗收指標 | 驗證步驟 | 預期結果 | 查核 |
|---|----------|----------|----------|------|
| 1 | Console 無紅色錯誤 | 進入 Play Mode 並完整遊玩，觀察 Console | 無任何紅色 error | [ ] |
| 2 | 無 "Invalid state transition" 警告 | 反覆操作 Start / Pause / Resume / Restart / GameOver，觀察 Console | 無此警告 | [ ] |
| 3 | 完整遊玩流程可運作 | Start 畫面 → 按 Space → 遊玩 → 吃食物成長加分 → 撞牆/撞自己 → GameOver → Restart | 全流程順暢無中斷 | [ ] |
| 4 | 亮黃色邊框清晰可見 | 觀察遊戲畫面格盤邊界 | 亮黃色粗邊框（Color 1,1,0；線寬 0.35）清晰可見 | [ ] |
| 5 | 方向輸入即時反應 | 連續快速切換方向鍵 | 方向變更在一個 tick（200ms）內反映 | [ ] |
| 6 | 可 Build 至 standalone | 依練習 1 建置 Windows 或 macOS | Build 成功且可執行 | [ ] |

複製以下指令貼入 Kiro IDE，請 AI 協助執行 Quality Gate 驗收：

```
請協助我對 2D 貪食蛇遊戲執行 Quality Gate 驗收。請進入 Play Mode 執行遊戲，並回報以下項目的結果：1) Console 是否有任何紅色錯誤，2) 操作狀態切換時是否出現 "Invalid state transition" 警告，3) 完整流程（Start → Space 開始 → 吃食物加分 → 碰撞 GameOver → Restart）是否可順利執行。針對任何未通過的項目，請說明原因並提供修正方案。
```

**預期結果：**
- Quality Gate 清單的 6 個項目全部勾選（✅）
- 若有任何項目未通過，AI 提供具體的修正方案，修正後重新驗收直到全綠

<details>
<summary>故障排除</summary>

| 問題 | 原因 | 解決方案 |
|------|------|----------|
| 出現 "Invalid state transition" 警告 | 按鍵觸發狀態轉換未加狀態守衛 | 在觸發 GameManager 方法前檢查 CurrentState（見模組 04 陷阱清單） |
| 邊框顏色不正確或不可見 | 顏色依賴 Inspector 值被覆蓋 | 在 GridRenderer 硬編碼 Color(1f,1f,0f,1f) 與線寬 0.35f |
| 方向反應延遲超過一個 tick | 輸入未走 buffer 或 tick 間隔設定錯誤 | 確認 InputValidator buffer 上限 1、每 tick 消耗，tick 間隔 200ms |
| InvalidOperationException | 使用了 legacy UnityEngine.Input | 改用 Keyboard.current 與 InputActionAsset |

</details>

---

## 自我檢核清單

完成本模組後，請確認以下項目：

- [ ] 我已學會使用自然語言觸發 Unity Build 流程
- [ ] 我已成功指定至少一個目標平台（Windows/macOS/WebGL）進行建置
- [ ] 我理解不同平台的 Build 參數差異（輸出格式、壓縮設定、架構選擇）
- [ ] 我已學會使用 AI 進行未使用變數偵測
- [ ] 我已學會使用 AI 進行命名規範檢查
- [ ] 我已學會使用 AI 分析 Draw Call 並獲得優化建議
- [ ] 我已學會使用 AI 檢視記憶體使用量並找出浪費
- [ ] 我已學會使用 Profiler 整合讀取效能數據並以表格呈現
- [ ] 我已學會使用自然語言進行自動化效能優化並比較前後差異
- [ ] 我已學會透過 AI 診斷 Build 編譯錯誤並獲得修復方案
- [ ] 我理解 AI 輔助修復的流程：診斷 → 分析原因 → 提供修復 → 驗證結果
- [ ] 我已用 Unity 常見陷阱清單完成建置前複查
- [ ] 我已逐項通過 Quality Gate 的 6 項驗收指標（零紅色錯誤、零狀態轉換警告、完整流程、亮黃邊框、200ms 反應、可 Build）

---

## 導航

[← 上一模組：實作練習 — 資源管理](07-exercise-assets.md) | [返回主目錄](../README.md) | [下一模組：成果整合與回顧 →](09-review.md)
