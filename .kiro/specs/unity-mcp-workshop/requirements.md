# Requirements Document

## Introduction

本工作坊以「遊戲 PM 從零規劃一款遊戲」為核心情境，教導參與者如何結合 Kiro Spec 驅動開發流程與 Unity MCP + Kiro Power 的 AI 輔助能力，完成從遊戲企劃、需求定義、技術設計到實際開發的完整流程。參與者將扮演遊戲 PM 角色，體驗以自然語言指揮 Unity Editor 的強大工作流。

## Glossary

- **Workshop_Platform**: 工作坊教學平台，包含所有教材、練習與指引的整體系統
- **Participant**: 參加工作坊的學員，在情境中扮演遊戲 PM 角色
- **Instructor**: 工作坊講師
- **Kiro_IDE**: Kiro 整合開發環境，提供 AI 輔助開發與 Spec 驅動開發功能
- **Kiro_Spec**: Kiro 的規格驅動開發系統，包含 Requirements → Design → Tasks 的工作流
- **Unity_Editor**: Unity 遊戲引擎編輯器
- **MCP_Server**: Model Context Protocol 伺服器，負責 AI 層與 Unity Editor 之間的通訊
- **Kiro_Power**: Kiro 的擴充功能模組（kiro-unity-accelerator），將 IDE 轉化為 Unity 開發 AI 助手
- **Unity_MCP_Package**: 安裝於 Unity Editor 中的 MCP 套件（來自 CoplayDev/unity-mcp）
- **Auto_Guidance_Hook**: Kiro 的自動導引鉤子，提供情境感知的開發指引
- **Exercise_Module**: 工作坊中的實作練習模組
- **Game_Project**: 工作坊中參與者規劃並開發的遊戲專案
- **Layered_Architecture**: 分層架構，將遊戲邏輯切分為純邏輯 Core 層（無 MonoBehaviour 相依、可單元/屬性測試）、Components 層、Rendering 層與 UI 層；以貪食蛇範例為 SnakeGame.Core、SnakeGame.Components、SnakeGame.Rendering、SnakeGame.UI 四個命名空間
- **Core_Layer**: 純邏輯層（如 SnakeGame.Core），不相依任何 MonoBehaviour 或 UnityEngine 執行期物件，可在 Unity EditMode 測試中以單元測試與屬性測試驗證
- **Correctness_Property**: 正確性屬性，以可執行斷言描述程式邏輯在所有有效輸入下必須恆成立的規則（例如：方向變更不得 180° 反向、分數不得超過上限、食物不得生成於蛇身上）
- **Property_Based_Test**: 屬性測試，對 Core_Layer 以大量隨機輸入驗證 Correctness_Property 是否恆成立，於 Unity EditMode 測試環境執行
- **Reference_Technical_Spec**: 參考技術規格，一份已內嵌技術約束、成功指標、反模式清單與提示技巧的黃金標準範本，供 Participant 直接複製貼上作為 Game Design Brief 與 Kiro Spec 各階段輸入
- **Quality_Gate**: 品質關卡（Definition of Done），一組 Participant 必須逐項驗證的具體驗收指標，作為遊戲是否達到生產品質的判定標準
- **Unity_Pitfall_Checklist**: Unity 常見陷阱檢查清單，明列 Input System、Script Execution Order、狀態守衛、視覺參數硬編碼等高風險項目與對應的正確作法
- **Input_System_Package**: Unity 的新版 Input System 套件；本工作坊一律使用此套件（Keyboard.current.xxxKey.wasPressedThisFrame 與 InputActionAsset），禁止使用 legacy 的 UnityEngine.Input
- **SubscribeToGameManager_Pattern**: 訂閱安全模式，元件訂閱 GameManager.OnStateChanged 時先 `-=` 再 `+=`、於 OnEnable 與 Start 皆呼叫、於 OnDisable 取消訂閱，以避免重複訂閱並因應 Script Execution Order 無法保證 Singleton 於 OnEnable 已就緒的問題
- **Meta_Skill**: 後設技能，指撰寫「約束優先、成功指標優先、反模式感知」的規格與提示，使 AI 能一次產出生產品質程式碼的能力

## Requirements

### 需求 1：工作坊環境前置準備指引

**使用者故事：** 身為 Participant，我想要清楚的環境前置準備指引，以便在工作坊開始前完成所有必要軟體的安裝。

#### 驗收條件

1. THE Workshop_Platform SHALL 提供前置準備檢查清單，包含 Unity Editor（指定 LTS 版本號）、Kiro IDE（指定最低版本號）、Node.js 18+ 的版本需求與下載連結
2. WHEN Participant 開啟前置準備頁面，THE Workshop_Platform SHALL 以編號步驟方式呈現每項軟體的安裝流程，並標示建議安裝順序與軟體間的相依關係
3. THE Workshop_Platform SHALL 提供各作業系統（Windows、macOS）的安裝差異說明
4. THE Workshop_Platform SHALL 提供每項軟體安裝完成後的驗證步驟（例如：執行版本確認指令），使 Participant 能自行確認安裝是否成功
5. IF Participant 的環境缺少任何前置軟體或驗證步驟未通過，THEN THE Workshop_Platform SHALL 提供對應的故障排除指引，包含至少 3 個常見問題與解決方案

### 需求 2：Kiro Power 安裝與 Unity MCP 連線設定

**使用者故事：** 身為 Participant，我想要完成 Kiro Power 安裝與 Unity MCP 連線設定，以便啟用 AI 輔助 Unity 開發的完整工具鏈。

#### 驗收條件

1. THE Workshop_Platform SHALL 提供在 Kiro IDE 中安裝 kiro-unity-accelerator Power 的逐步教學，包含開啟 Powers 面板、點擊新增、選擇 Custom Power 的完整操作路徑
2. THE Workshop_Platform SHALL 提供在 Unity Editor 中透過 Package Manager 安裝 unity-mcp 套件的教學，包含 Git URL（https://github.com/CoplayDev/unity-mcp.git?path=/MCPForUnity#main）與安裝後的確認步驟
3. WHEN 兩端安裝完成，THE Workshop_Platform SHALL 引導 Participant 設定 MCP Server 連線參數（HTTP 模式或 stdio 模式），並透過在 Kiro IDE 中輸入測試指令（例如：「列出目前場景中的所有物件」）驗證連線成功
4. THE Workshop_Platform SHALL 提供安裝 Auto-Guidance Hook 的教學，包含檔案複製指令與 Hook 觸發行為的說明
5. IF 安裝或連線過程發生錯誤，THEN THE Workshop_Platform SHALL 提供常見錯誤的解決方案，至少涵蓋：Port 8080 被佔用、Unity Editor 未開啟 MCP Window、mcp.json 設定格式錯誤
6. THE Workshop_Platform SHALL 以架構圖說明完整通訊架構：Developer（自然語言）→ AI Layer（意圖理解與規劃）→ MCP Protocol → Unity Editor（執行層）

### 需求 3：情境導入 — 遊戲 PM 角色與專案啟動

**使用者故事：** 身為 Participant，我想要進入遊戲 PM 的角色情境，以便理解如何從零開始規劃一款遊戲。

#### 驗收條件

1. THE Workshop_Platform SHALL 提供一個具體的遊戲企劃情境（例如：2D 貪食蛇遊戲），包含遊戲類型、目標玩家族群、核心玩法概述，作為整個工作坊的貫穿專案
2. THE Workshop_Platform SHALL 說明遊戲 PM 在專案中的職責：定義遊戲願景、拆解功能需求、協調技術實現，並說明各職責如何對應到後續 Kiro Spec 工作流階段
3. WHEN Participant 進入此模組，THE Workshop_Platform SHALL 引導 Participant 撰寫遊戲企劃概要（Game Design Brief），該概要至少包含以下章節：遊戲概念、目標受眾、核心機制、主要功能列表、成功指標
4. THE Workshop_Platform SHALL 示範如何將遊戲企劃概要轉化為可執行的開發計畫，該計畫包含功能拆解、優先順序排列、以及各功能與 Kiro Spec Requirements 階段的對應關係
5. WHEN Participant 完成 Game Design Brief 撰寫，THE Workshop_Platform SHALL 提供自我檢核清單，供 Participant 驗證其企劃概要是否涵蓋所有必要章節且內容足以進入需求定義階段
6. THE Workshop_Platform SHALL 提供一份可直接複製貼上的 Reference_Technical_Spec 作為黃金標準範本，該範本已內嵌技術約束、成功指標與反模式清單，使 Participant 的 Game Design Brief 不流於模糊描述（詳見需求 15）

### 需求 4：使用 Kiro Spec 定義遊戲需求（Requirements 階段）

**使用者故事：** 身為 Participant（遊戲 PM），我想要學會使用 Kiro Spec 的 Requirements 工作流，以便將遊戲企劃轉化為結構化的需求文件。

#### 驗收條件

1. THE Workshop_Platform SHALL 說明 Kiro Spec 的三階段工作流：Requirements → Design → Tasks，並以圖示呈現各階段的輸入、輸出與轉換關係
2. THE Exercise_Module SHALL 引導 Participant 在 Kiro IDE 中建立新的 Spec，選擇「Start with Requirements」工作流，並提供操作步驟截圖或文字說明
3. THE Workshop_Platform SHALL 說明 EARS 模式（Event-Action-Response-State）的語法規則與範例，使 Participant 理解生成的需求文件格式
4. WHEN Participant 以自然語言描述遊戲功能需求，THE Kiro_IDE SHALL 協助生成符合 EARS 模式的需求文件，包含使用者故事與驗收條件
5. THE Exercise_Module SHALL 示範如何將遊戲功能（角色移動、關卡設計、UI 系統）拆解為獨立的需求項目，每個功能至少產生 1 個需求項目
6. THE Exercise_Module SHALL 引導 Participant 審閱需求文件，透過檢核清單確認每條需求皆具備明確的驗收條件且可獨立驗證

### 需求 5：使用 Kiro Spec 進行技術設計（Design 階段）

**使用者故事：** 身為 Participant（遊戲 PM），我想要學會使用 Kiro Spec 的 Design 工作流，以便將需求轉化為技術設計方案。

#### 驗收條件

1. THE Exercise_Module SHALL 引導 Participant 從已完成的需求文件進入 Design 階段，包含明確的操作步驟說明與進入 Design 階段前的需求完成狀態確認
2. WHEN Participant 確認需求文件，THE Kiro_IDE SHALL 協助生成技術設計文件，包含架構決策（技術選型與理由）、資料流（系統元件間的資料傳遞路徑）與介面設計（使用者互動介面的結構定義）
3. THE Exercise_Module SHALL 示範如何在設計文件中定義 Unity 專案的場景結構（Scene 層級與切換邏輯）、腳本架構（MonoBehaviour 類別職責劃分）與資源組織（Asset 資料夾分類規則）
4. THE Exercise_Module SHALL 示範在設計文件中採用 Layered_Architecture，將遊戲邏輯切分為純邏輯 Core 層與 Components / Rendering / UI 層（詳見需求 12）
5. THE Exercise_Module SHALL 引導 Participant 審閱設計文件，透過需求追溯矩陣逐項確認每條需求皆有對應的技術設計方案
6. IF 生成的設計文件未涵蓋所有需求項目或 Participant 認為技術方案不適當，THEN THE Kiro_IDE SHALL 支援 Participant 以自然語言描述修改意圖並重新生成或局部更新設計文件

### 需求 6：使用 Kiro Spec 建立開發任務（Tasks 階段）

**使用者故事：** 身為 Participant（遊戲 PM），我想要學會使用 Kiro Spec 的 Tasks 工作流，以便將設計方案拆解為可執行的開發任務。

#### 驗收條件

1. THE Exercise_Module SHALL 引導 Participant 從設計文件進入 Tasks 階段，包含說明 Tasks 階段在 Kiro Spec 三階段工作流中的定位與輸入條件
2. WHEN Participant 確認設計文件，THE Kiro_IDE SHALL 協助生成任務清單，每個任務包含任務描述、驗收條件、相依關係，且任務清單至少包含 3 個任務項目
3. THE Exercise_Module SHALL 示範任務清單如何對應到實際的 Unity 開發工作，針對建立場景、撰寫腳本、設定資源各提供至少一個任務對應範例
4. THE Exercise_Module SHALL 引導 Participant 依據任務相依關係判斷執行順序，並以視覺化方式（如編號順序或相依圖）呈現任務的先後關係，使 Participant 能說明為何某任務需先於另一任務執行
5. THE Exercise_Module SHALL 引導 Participant 審閱並調整生成的任務清單，包含新增、刪除或修改任務內容，直到任務清單完整涵蓋設計文件中的所有功能項目

### 需求 7：實作練習 — 使用 AI 建構遊戲場景

**使用者故事：** 身為 Participant，我想要根據 Spec 中的任務，使用自然語言透過 Kiro Power 建構遊戲場景，以便體驗 AI 輔助開發的效率。

#### 驗收條件

1. THE Exercise_Module SHALL 引導 Participant 選取 Tasks 清單中的場景建構任務，並說明該任務在整體建構流程中的順序與前置相依任務
2. WHEN Participant 以自然語言描述場景需求，THE Kiro_Power SHALL 透過 MCP_Server 在 Unity_Editor 中建立 GameObject、設定 Transform、配置 Component，並在操作完成後於 Kiro_IDE 中顯示執行結果摘要
3. THE Exercise_Module SHALL 包含至少 3 個依序執行的建構步驟，涵蓋地形建立、角色放置、障礙物配置，每個步驟須提供範例自然語言輸入供 Participant 參考
4. THE Exercise_Module SHALL 提供每個步驟的預期結果驗證方式，包含 Unity_Editor 中應可觀察到的 GameObject 名稱、Transform 數值範圍、以及 Component 配置狀態
5. IF Kiro_Power 透過 MCP_Server 執行操作失敗或回傳非預期結果，THEN THE Exercise_Module SHALL 提供故障排除指引，包含常見失敗原因說明與建議的替代自然語言描述方式

### 需求 8：實作練習 — 使用 AI 管理遊戲資源

**使用者故事：** 身為 Participant，我想要使用自然語言管理 Game_Project 的資源，以便學會 AI 輔助的資產管理工作流。

#### 驗收條件

1. THE Exercise_Module SHALL 提供使用自然語言匯入、組織、搜尋 Asset（包含圖片、音效、腳本、Prefab 等類型）的練習情境，每種操作類型至少包含 1 個練習步驟
2. WHEN Participant 輸入自然語言指令，THE Kiro_Power SHALL 透過 MCP_Server 執行對應的 Asset 操作（匯入檔案、移動至指定資料夾、重新命名、依名稱或類型搜尋）
3. THE Exercise_Module SHALL 示範如何使用 AI 進行 Asset 相依性分析，並呈現相依關係結果與建議的整理操作
4. THE Exercise_Module SHALL 包含至少 3 個由淺入深的資源管理練習任務：第 1 級為單一 Asset 匯入與搜尋、第 2 級為批次 Asset 組織與資料夾結構管理、第 3 級為相依性分析與衝突解決
5. IF Asset 操作執行失敗或回傳錯誤，THEN THE Exercise_Module SHALL 提供錯誤原因說明與建議的修正方式
6. THE Exercise_Module SHALL 提供每個練習任務的預期結果描述，供 Participant 自行比對驗證操作是否成功

### 需求 9：實作練習 — 使用 AI 進行 Build 與品質檢查

**使用者故事：** 身為 Participant，我想要使用自然語言執行 Build 流程與品質檢查，以便學會 AI 輔助的建置與品質管理。

#### 驗收條件

1. THE Exercise_Module SHALL 提供至少 1 個使用自然語言觸發 Unity Build 流程的練習情境，並為每個練習提供預期建置結果描述供 Participant 自行驗證
2. WHEN Participant 以自然語言指定目標平台（至少支援 Windows、macOS、WebGL 其中一種），THE Kiro_Power SHALL 透過 MCP_Server 設定對應的 Build 參數（包含平台、場景清單、輸出路徑）並執行建置
3. THE Exercise_Module SHALL 示範如何使用自然語言進行程式碼品質分析（例如：未使用變數偵測、命名規範檢查）與效能瓶頸檢查（例如：Draw Call 分析、記憶體使用量檢視），各至少示範 1 種分析類型
4. IF Build 過程發生錯誤，THEN THE Exercise_Module SHALL 示範如何透過 AI 輔助診斷與修復至少 1 種常見 Build 錯誤（例如：腳本編譯錯誤、缺少資源參照），包含錯誤原因說明與修正步驟
5. THE Exercise_Module SHALL 引導 Participant 依據 Quality_Gate（詳見需求 16）逐項驗證遊戲是否達到生產品質的驗收指標

### 需求 10：工作坊成果整合與回顧

**使用者故事：** 身為 Participant，我想要回顧整個工作坊的學習成果，以便鞏固所學並了解後續學習方向。

#### 驗收條件

1. THE Workshop_Platform SHALL 提供工作坊整體學習路徑圖，標示所有練習模組（需求 1 至需求 9 對應的模組）之間的相依關係與建議完成順序
2. WHEN Participant 完成所有練習模組（每個模組中的所有練習任務皆已執行且通過該模組的驗證步驟），THE Workshop_Platform SHALL 提供成果自我檢核清單，涵蓋每個模組對應的核心技能項目
3. IF Participant 尚未完成所有練習模組，THEN THE Workshop_Platform SHALL 顯示目前完成進度，並標示尚未完成的模組清單
4. THE Workshop_Platform SHALL 提供後續進階學習資源，以列表形式呈現 Kiro Power 的 40+ 工具模組與 14 個領域知識導引檔案，每項資源包含名稱、用途說明與對應的學習情境
5. THE Workshop_Platform SHALL 提供至少 3 條從工作坊專案延伸到實際遊戲開發的建議路徑，每條路徑包含目標說明、所需額外技能與推薦的學習資源

### 需求 11：工作坊教材結構與導航

**使用者故事：** 身為 Participant，我想要清晰的教材結構與導航，以便快速找到所需的學習內容。

#### 驗收條件

1. THE Workshop_Platform SHALL 以 Markdown 文件形式組織所有教材，存放於 Git 倉庫中
2. THE Workshop_Platform SHALL 提供主目錄頁面，列出所有模組標題、1 至 3 句話的模組簡介、預估完成時間與難度等級
3. WHEN Participant 完成當前模組，THE Workshop_Platform SHALL 在模組末尾提供包含前一模組連結、下一模組連結、以及返回主目錄連結的導航區塊
4. THE Workshop_Platform SHALL 在每個模組開頭標示預估完成時間（以分鐘為單位）與難度等級（初級、中級、進階三級）
5. THE Workshop_Platform SHALL 以遊戲 PM 規劃遊戲的時間軸作為教材的敘事主線，每個模組的標題或引言段落須明確對應遊戲 PM 時間軸中的階段名稱（例如：企劃發想、需求定義、技術設計、開發實作、建置驗收）
6. THE Workshop_Platform SHALL 在每個模組頁面頂部提供返回主目錄的導航連結

### 需求 12：教學可測試的分層架構（Layered Architecture）

**使用者故事：** 身為 Participant，我想要學會將遊戲邏輯切分為可測試的分層架構，以便讓 AI 產出的程式碼具備可測試性與可維護性，避免邏輯與 Unity 執行期物件糾纏。

#### 驗收條件

1. THE Workshop_Platform SHALL 說明 Layered_Architecture 的分層原則，將遊戲邏輯切分為純邏輯 Core 層、Components 層、Rendering 層與 UI 層，並說明各層的職責邊界與相依方向
2. THE Workshop_Platform SHALL 規定 Core_Layer 不得相依任何 MonoBehaviour 或 UnityEngine 執行期物件，使 Core_Layer 可在 Unity EditMode 測試中以單元測試與屬性測試獨立驗證
3. THE Workshop_Platform SHALL 以貪食蛇範例示範四層命名空間的劃分：SnakeGame.Core（純邏輯，如 GameState、Direction、GridConfig、SnakeGrid、CollisionChecker、FoodPlacer、InputValidator、ScoreCalculator）、SnakeGame.Components（如 GameManager、SnakeController、InputController、FoodSpawner、ScoreManager、CollisionDetector、PauseHandler）、SnakeGame.Rendering（如 GridRenderer、ColorConfig）、SnakeGame.UI（如 UIManager、StartPanel、PausePanel、GameOverPanel）
4. THE Workshop_Platform SHALL 說明將純邏輯與 MonoBehaviour 分離的理由，包含可測試性、可維護性與降低 AI 產生 Unity 陷阱的機率
5. WHEN Participant 進行技術設計，THE Workshop_Platform SHALL 提供將遊戲功能歸入正確分層的判斷準則與檢核清單

### 需求 13：正確性屬性與屬性測試練習（Correctness Properties + PBT）

**使用者故事：** 身為 Participant，我想要為遊戲核心邏輯定義可執行的正確性屬性並以屬性測試驗證，以便在實作早期即攔截經典邏輯錯誤。

#### 驗收條件

1. THE Exercise_Module SHALL 提供一個模組或練習，引導 Participant 為 Core_Layer 定義可執行的 Correctness_Property
2. THE Exercise_Module SHALL 以貪食蛇範例至少定義以下 Correctness_Property：方向變更有效性（不得 180° 反向）、邊界碰撞偵測、自身碰撞偵測、分數箝制於上限（MaxScore 999999）、食物不得生成於蛇身且避免連續相同位置
3. THE Exercise_Module SHALL 引導 Participant 撰寫並執行 Unity EditMode 測試，以 Property_Based_Test 對 Core_Layer 驗證上述 Correctness_Property
4. THE Exercise_Module SHALL 為每個 Correctness_Property 提供可直接複製貼上的測試程式碼或測試生成提示
5. IF 屬性測試失敗，THEN THE Exercise_Module SHALL 提供如何解讀失敗反例（counterexample）並據以定位邏輯錯誤的指引

### 需求 14：Unity 常見陷阱檢查清單（Unity Pitfall Checklist）

**使用者故事：** 身為 Participant，我想要一份明確的 Unity 常見陷阱檢查清單，以便在指揮 AI 產生程式碼時避開經典錯誤並逐項查核。

#### 驗收條件

1. THE Workshop_Platform SHALL 提供 Unity_Pitfall_Checklist，並為每個項目提供可勾選的檢查條目與對應的正確作法
2. THE Workshop_Platform SHALL 在檢查清單中規定一律使用 Input_System_Package（Keyboard.current.xxxKey.wasPressedThisFrame 與 InputActionAsset 的 Player/Move performed callback），並禁止使用 legacy 的 UnityEngine.Input
3. THE Workshop_Platform SHALL 在檢查清單中規定 SubscribeToGameManager_Pattern：先 `-=` 再 `+=`、於 OnEnable 與 Start 皆呼叫、於 OnDisable 取消訂閱，並規定 GameManager 於 Awake 設定 static Instance、其他元件不得於自身 Awake 存取 GameManager.Instance
4. THE Workshop_Platform SHALL 在檢查清單中規定每個由輸入觸發的狀態轉換皆須加上狀態守衛（例如：Space 僅於 Start 狀態生效、Escape 暫停僅於 Playing 狀態生效、Escape 恢復僅於 Paused 狀態生效）
5. THE Workshop_Platform SHALL 在檢查清單中規定關鍵視覺參數須於程式碼中硬編碼（例如：GridRenderer 邊框顏色 Color(1,1,0,1) 亮黃、寬度 0.35），而非僅依賴 Inspector 或 ScriptableObject 數值，並提供具 CreateDefault() 靜態工廠方法的 ScriptableObject（如 ColorConfig）作為執行期後備
6. THE Workshop_Platform SHALL 說明 GameManager FSM 應以 _isTransitioning 守衛避免重入並於 LateUpdate 重置、以 IsRestarting 旗標處理重新開始流程

### 需求 15：技術扎實的參考規格與更豐富的複製貼上輸入

**使用者故事：** 身為 Participant，我想要一份已內嵌技術約束與提示技巧的參考技術規格，以便讓 AI 一次產出生產品質的遊戲，而非模糊描述導致低品質結果。

#### 驗收條件

1. THE Workshop_Platform SHALL 提供一份完整的 Reference_Technical_Spec 作為可直接複製貼上的黃金標準範本，取代原本模糊的 Game Design Brief 與 Kiro Spec 輸入
2. THE Reference_Technical_Spec SHALL 內嵌完整技術約束，至少涵蓋：Unity 6+（URP）2D、Input_System_Package 限定、Layered_Architecture 命名空間劃分、20x20 格盤置中於原點、200ms tick、無 180° 反向、輸入緩衝上限 1、計分規則（每食物 10 分、2 秒內連擊 +5、上限 999999）、PlayerPrefs 高分、邊界與自身碰撞判定、狀態機（Start→Playing→Paused/GameOver）轉換
3. THE Reference_Technical_Spec SHALL 內嵌提示技巧，包含：於開頭陳述所有約束、定義成功指標、列出反模式（anti-patterns），並指示 AI 完整一次到位實作、不要分批實作
4. THE Workshop_Platform SHALL 將 Reference_Technical_Spec 拆解為對應 Kiro Spec 各階段（Requirements / Design / Tasks）的可複製貼上輸入提示
5. WHEN Participant 複製 Reference_Technical_Spec 作為輸入，THE Workshop_Platform SHALL 確保該範本不含 `{placeholder}` 佔位符且內容完整可直接執行

### 需求 16：品質關卡與完成定義（Quality Gate / Definition of Done）

**使用者故事：** 身為 Participant，我想要一組具體的驗收指標作為品質關卡，以便客觀判定所完成的遊戲是否達到生產品質。

#### 驗收條件

1. THE Workshop_Platform SHALL 在 Build 與品質檢查模組中提供 Quality_Gate，列出 Participant 必須逐項驗證的具體驗收指標
2. THE Quality_Gate SHALL 要求 Play Mode 下 Console 無任何紅色錯誤
3. THE Quality_Gate SHALL 要求 Console 無任何「Invalid state transition」警告
4. THE Quality_Gate SHALL 要求完整遊玩流程可運作：Start → 按 Space → 遊玩 → 吃食物/成長/計分 → 碰撞 → GameOver → Restart
5. THE Quality_Gate SHALL 要求亮黃色邊框可見
6. THE Quality_Gate SHALL 要求方向輸入於一個 tick（200ms）內反應
7. THE Quality_Gate SHALL 要求可成功 Build 至 Windows 或 macOS standalone
8. WHEN Participant 逐項完成 Quality_Gate 驗證，THE Workshop_Platform SHALL 提供可勾選的檢核清單供 Participant 判定遊戲是否達成完成定義

### 需求 17：後設技能 — 撰寫能產出高品質 AI 輸出的規格與提示

**使用者故事：** 身為 Participant，我想要學會撰寫能讓 AI 一次產出生產品質程式碼的規格與提示，以便將此後設技能遷移到任何未來的開發專案。

#### 驗收條件

1. THE Workshop_Platform SHALL 明確教導 Meta_Skill：撰寫「約束優先、成功指標優先、反模式感知」的規格與提示
2. THE Workshop_Platform SHALL 說明模糊輸入如何導致 AI 產出低品質程式碼，並以本工作坊的前後對照（模糊輸入 vs Reference_Technical_Spec）作為示例
3. THE Workshop_Platform SHALL 提供撰寫高品質規格與提示的可重用準則，至少涵蓋：於開頭陳述所有約束、定義可量測的成功指標、列出應避免的反模式、指示 AI 完整一次到位實作
4. WHEN Participant 撰寫自己的規格或提示，THE Workshop_Platform SHALL 提供檢核清單供 Participant 驗證其輸入是否具備約束、成功指標與反模式三要素
