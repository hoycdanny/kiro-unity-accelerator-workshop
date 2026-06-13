# 情境導入 — 遊戲 PM 角色與專案啟動

[← 返回主目錄](../README.md)

> 📍 遊戲 PM 時間軸：**企劃發想**

| 預估時間 | 難度等級 | 前置模組 |
|----------|----------|----------|
| 20 分鐘 | 🟢 初級 | [01 - Kiro Power 安裝與 MCP 連線](01-kiro-power-setup.md) |

## 學習目標

- 理解遊戲 PM 在專案中的核心職責
- 掌握遊戲企劃概要（Game Design Brief）的撰寫結構
- 學會將企劃概要轉化為可執行的開發計畫
- 了解遊戲 PM 各職責如何對應 Kiro Spec 工作流階段

---

## 遊戲企劃情境

本工作坊以一款 **2D 貪食蛇遊戲** 作為貫穿全程的專案情境。你將扮演這款遊戲的 PM，從零開始規劃並推動開發。

### 專案概覽

| 項目 | 內容 |
|------|------|
| 遊戲類型 | 2D 休閒街機遊戲 |
| 目標玩家族群 | 8-35 歲休閒玩家，偏好簡單上手、短局制的遊戲體驗 |
| 核心玩法 | 玩家控制一條蛇在封閉場地中移動，吃到食物後身體變長，碰到牆壁或自身則遊戲結束 |
| 開發引擎 | Unity（2D 模式） |
| 預計開發範圍 | 基礎玩法 + 計分系統 + 簡易 UI |

### 為什麼選擇貪食蛇？

- **規則簡單明確**：核心機制容易理解，適合作為教學範例
- **功能可拆解**：移動、碰撞、計分、UI 等功能模組清晰獨立
- **適合 Spec 驅動開發**：每個功能都能對應到明確的需求、設計與任務
- **Unity 2D 友善**：不需要複雜的 3D 資源，降低實作門檻

---

## 遊戲 PM 職責與 Kiro Spec 工作流對應

作為遊戲 PM，你的核心職責可以直接對應到 Kiro Spec 的三階段工作流：

| PM 職責 | 說明 | 對應 Kiro Spec 階段 |
|---------|------|---------------------|
| 定義遊戲願景 | 確立遊戲的核心概念、目標受眾與成功指標 | **Requirements**（需求定義） |
| 拆解功能需求 | 將遊戲願景拆解為具體、可驗證的功能需求 | **Requirements**（需求定義） |
| 協調技術實現 | 確認技術方案可行性，定義系統架構與介面 | **Design**（技術設計） |
| 管理開發任務 | 將設計方案拆解為可執行任務，排定優先順序 | **Tasks**（任務建立） |
| 驗收與品質把關 | 依據驗收條件確認功能完成度 | 各階段的驗收條件 |

### 工作流對應圖

```mermaid
flowchart LR
    subgraph PM 職責
        A[定義遊戲願景] --> B[拆解功能需求]
        B --> C[協調技術實現]
        C --> D[管理開發任務]
        D --> E[驗收與品質把關]
    end

    subgraph Kiro Spec 工作流
        R[Requirements] --> DS[Design]
        DS --> T[Tasks]
    end

    A -.-> R
    B -.-> R
    C -.-> DS
    D -.-> T
```

---

## Game Design Brief（遊戲企劃概要）

以下是一份完整的遊戲企劃概要範本。這份範本已預填完成，你可以直接複製使用，作為後續 Kiro Spec 工作流的輸入基礎。

### 複製以下完整的遊戲企劃概要：

```markdown
# 遊戲企劃概要：2D 貪食蛇

## 遊戲概念

一款經典的 2D 貪食蛇遊戲，玩家控制一條蛇在格狀場地中移動，透過吃食物來增長身體並累積分數。遊戲採用簡潔的視覺風格與直覺的操作方式，提供短局制的休閒遊戲體驗。每局遊戲時間約 1-5 分鐘，適合碎片化時間遊玩。

## 目標受眾

- 年齡層：8-35 歲
- 玩家類型：休閒玩家、懷舊玩家
- 遊玩情境：通勤、課間休息、等待時間等碎片化時段
- 平台偏好：桌面端（Windows/macOS），未來可擴展至 WebGL
- 玩家期望：簡單上手、短局制、有挑戰性的分數追求

## 核心機制

1. **移動系統**：蛇以固定速度在格狀場地中移動，玩家透過方向鍵（上下左右）控制移動方向，蛇不能反向移動
2. **成長機制**：蛇吃到食物後身體增長一格，食物隨機出現在場地空白處
3. **碰撞判定**：蛇頭碰到場地邊界或自身身體時遊戲結束
4. **計分規則**：每吃一個食物得 10 分，連續吃食物的間隔時間越短，額外加分越多
5. **難度遞增**：隨著蛇身變長，可活動空間減少，自然提升遊戲難度

## 主要功能列表

| 編號 | 功能名稱 | 說明 | 優先級 |
|------|----------|------|--------|
| F1 | 蛇的移動與控制 | 方向鍵控制蛇的移動方向，固定速度前進 | P0（必要） |
| F2 | 食物生成系統 | 隨機在空白格生成食物，蛇吃到後重新生成 | P0（必要） |
| F3 | 碰撞偵測系統 | 偵測蛇頭與邊界、自身的碰撞，觸發遊戲結束 | P0（必要） |
| F4 | 計分系統 | 記錄當局分數與歷史最高分 | P0（必要） |
| F5 | 遊戲 UI | 顯示分數、最高分、遊戲結束畫面、重新開始按鈕 | P1（重要） |
| F6 | 遊戲狀態管理 | 管理遊戲開始、進行中、暫停、結束等狀態切換 | P1（重要） |
| F7 | 音效回饋 | 吃食物音效、遊戲結束音效、背景音樂 | P2（加分） |
| F8 | 難度等級選擇 | 提供不同初始速度的難度選項 | P2（加分） |

## 成功指標

1. **功能完整性**：P0 優先級的所有功能皆可正常運作且通過驗收測試
2. **操作流暢度**：蛇的移動回應時間 < 100ms，無明顯卡頓
3. **遊戲體驗**：單局遊戲時間在 1-5 分鐘之間，符合休閒遊戲節奏
4. **程式碼品質**：所有腳本通過基本程式碼品質檢查，無編譯警告
5. **可建置性**：專案可成功 Build 為目標平台的可執行檔
```

---

## 從企劃概要到可執行開發計畫

撰寫完 Game Design Brief 後，下一步是將企劃概要轉化為可執行的開發計畫。這個過程包含三個步驟：

> 💡 **進階提示：** 除了傳統的功能拆解流程，你也可以透過 Kiro Power + MCP 加速原型驗證：從概念圖/參考圖直接建構場景原型，或自動生成佔位資源（Sprite、音效、動畫）來加速原型開發。詳見本節末尾的「AI 輔助快速原型開發」段落。

### 步驟一：功能拆解

從主要功能列表中，將每個功能進一步拆解為具體的實作項目：

| 功能 | 拆解後的實作項目 |
|------|-----------------|
| F1 蛇的移動與控制 | 格狀場地建立、蛇物件建立、方向輸入偵測、移動邏輯實作、反向移動限制 |
| F2 食物生成系統 | 食物物件建立、隨機位置演算法、空白格偵測、食物重生邏輯 |
| F3 碰撞偵測系統 | 邊界碰撞偵測、自身碰撞偵測、碰撞事件觸發 |
| F4 計分系統 | 分數變數管理、得分邏輯、最高分記錄（PlayerPrefs）|
| F5 遊戲 UI | HUD 分數顯示、遊戲結束面板、重新開始按鈕、主選單 |
| F6 遊戲狀態管理 | 狀態機設計、狀態切換邏輯、暫停功能 |

### 步驟二：優先順序排列

依據功能相依性與優先級，排定開發順序：

```
第一階段（P0 核心玩法）
├── 1. 格狀場地建立（F1 前置）
├── 2. 蛇的移動與控制（F1）
├── 3. 食物生成系統（F2，依賴場地）
├── 4. 碰撞偵測系統（F3，依賴蛇與場地）
└── 5. 計分系統（F4，依賴食物系統）

第二階段（P1 體驗完善）
├── 6. 遊戲狀態管理（F6）
└── 7. 遊戲 UI（F5，依賴狀態管理與計分）

第三階段（P2 加分項目）
├── 8. 音效回饋（F7）
└── 9. 難度等級選擇（F8）
```

### 步驟三：對應 Kiro Spec Requirements 階段

每個功能都將在 Kiro Spec 的 Requirements 階段被轉化為結構化的需求項目：

| 開發計畫項目 | 對應 Requirements 需求項目 | 需求類型 |
|-------------|---------------------------|----------|
| 格狀場地建立 | 場地系統需求：定義場地大小、格線規格 | 系統需求 |
| 蛇的移動與控制 | 角色控制需求：定義輸入方式、移動規則 | 功能需求 |
| 食物生成系統 | 物件生成需求：定義生成規則、位置限制 | 功能需求 |
| 碰撞偵測系統 | 碰撞系統需求：定義碰撞類型、觸發行為 | 功能需求 |
| 計分系統 | 計分需求：定義得分規則、記錄方式 | 功能需求 |
| 遊戲 UI | 介面需求：定義 UI 元素、互動行為 | 介面需求 |
| 遊戲狀態管理 | 狀態管理需求：定義狀態種類、切換條件 | 系統需求 |

> 💡 **提示：** 在下一個模組（03 - 使用 Kiro Spec 定義需求），你將實際使用 Kiro IDE 將這些功能項目轉化為符合 EARS 模式的結構化需求文件。

---

## Reference Technical Spec（參考技術規格．黃金標準範本）

> 🏆 **為什麼需要這份範本？** 上面的 Game Design Brief 適合對齊「要做什麼」，但若直接拿它去餵 AI，產出的程式碼往往「能跑但品質差」——因為它沒有告訴 AI 任何**技術約束、成功指標與反模式**。實務經驗顯示，AI 產出品質的最大變因不是模型，而是**輸入規格的精確度**。
>
> 以下這份「參考技術規格」把貪食蛇的所有硬性約束、可量測成功指標、應避免的反模式，以及提示技巧全部寫進去。它是一份可直接複製貼上的黃金標準範本，能讓 AI 一次到位產出生產品質的程式碼。

### 這份範本的四大要素

| 要素 | 作用 |
|------|------|
| **技術約束（Constraints）** | 明確告訴 AI 必須遵守的硬性規則，消除模糊空間 |
| **成功指標（Success Metrics）** | 定義「完成」的客觀標準，對應模組 08 的 Quality Gate |
| **反模式（Anti-Patterns）** | 明列要避開的 Unity 常見陷阱，對應模組 04 的陷阱檢查清單 |
| **提示技巧（Prompt Techniques）** | 指示 AI 一次到位、不要分批，並先陳述約束再實作 |

### 複製以下完整的參考技術規格：

```
用 Unity 6+（URP）製作一款經典 2D 貪食蛇遊戲。請嚴格遵守以下所有約束條件，一次到位完整實作，不要分批。

────────────── 技術約束（最優先遵守）──────────────

【輸入系統】
- 一律使用 Input System Package（新版）作為唯一輸入後端
- 禁止使用 legacy 的 UnityEngine.Input（否則會拋 InvalidOperationException）
- 鍵盤偵測使用 Keyboard.current.xxxKey.wasPressedThisFrame
- 方向輸入使用 InputActionAsset 的 "Player/Move" action 搭配 performed callback

【腳本初始化時序】
- GameManager 在 Awake() 設定 static Instance
- 其他所有 MonoBehaviour 禁止在 Awake() 中存取 GameManager.Instance
- 需要訂閱 GameManager.OnStateChanged 的元件必須實作 SubscribeToGameManager() helper：
  先 -= 再 += 防止重複訂閱；在 OnEnable() 與 Start() 中都呼叫；在 OnDisable() 取消訂閱
  原因：Script Execution Order 不保證 OnEnable 時 Singleton 已初始化

【狀態守衛】
- 任何由按鍵觸發 GameManager 方法的地方，都必須先檢查 CurrentState 是否允許
- StartPanel 的 Space 鍵只在 GameState.Start 時觸發
- PauseHandler 的 Escape 鍵只在 GameState.Playing 時觸發
- PausePanel 的 Escape 鍵只在 GameState.Paused 時觸發

【視覺參數硬編碼】
- 邊界顏色在 GridRenderer 中硬編碼為亮黃色 Color(1f, 1f, 0f, 1f)，線寬 0.35f
- 不依賴 ScriptableObject 的 Inspector 值，避免 Inspector 覆蓋程式碼預設值
- ColorConfig 用 ScriptableObject，但提供 CreateDefault() 靜態工廠作為 runtime fallback

────────────── 分層架構（可測試）──────────────

SnakeGame.Core（純邏輯，無 MonoBehaviour 相依，可單元/屬性測試）：
  GameState、Direction（IsValid/IsOpposite/IsSame/IsValidChange）、GridConfig（20x20、CellSize=1、原點 offset -10,-10）、
  SnakeGrid、CollisionChecker（邊界 + 自身碰撞；isGrowing 時尾巴不移除，全部 segments 都要檢查）、
  FoodPlacer（避免連續同位置）、InputValidator（buffer 上限 1，每 tick 消耗）、
  ScoreCalculator（BasePoints=10、ComboBonus=5、ComboWindow=2.0s、MaxScore=999999）

SnakeGame.Components（MonoBehaviour）：
  GameManager（Singleton + FSM，_isTransitioning 防同幀多次轉換並於 LateUpdate 重置、IsRestarting 旗標）、
  SnakeController（tick 200ms）、InputController、FoodSpawner、ScoreManager（PlayerPrefs key "HighScore"）、
  CollisionDetector、PauseHandler

SnakeGame.Rendering：GridRenderer、ColorConfig
SnakeGame.UI：UIManager、StartPanel、PausePanel、GameOverPanel

────────────── 遊戲規則 ──────────────

- 20x20 格盤以世界原點為中心（offset -10,-10），每格 1 unit
- 蛇以 200ms 固定間隔 tick-based 移動（非物理引擎）
- 方向鍵 / WASD 控制，不能 180 度反向；斜向輸入取絕對值大者，相等則忽略
- 輸入 buffer 最多 1 個，每 tick 消耗
- 初始蛇長 3（頭在 grid 9,10 方向右）
- 吃食物後下次移動不移除尾巴（增長一格）
- 食物隨機生成於非蛇身格子，避免連續同位置
- 邊界碰撞：x<0 || x>=20 || y<0 || y>=20；自身碰撞：蛇頭移到任何身體節的位置
- 碰撞即 GameOver，不用物理 Collider
- 計分：每食物 10 分，2 秒內連吃 combo +5 分，上限 999999；最高分用 PlayerPrefs 持久化
- 難度純靠空間減少，無速度變化

────────────── 狀態機 ──────────────

Start -(StartGame)-> Playing
Playing -(PauseGame)-> Paused
Playing -(TriggerGameOver)-> GameOver
Paused -(ResumeGame)-> Playing
Paused -(RestartGame)-> Playing（reset）
GameOver -(RestartGame)-> Playing（reset）

────────────── 反模式（務必避免）──────────────

- 使用 legacy UnityEngine.Input
- 在其他元件的 Awake() 存取 GameManager.Instance
- 訂閱事件未先 -= 造成重複訂閱
- 按鍵觸發狀態轉換時未加狀態守衛，導致 "Invalid state transition" 警告
- 關鍵視覺參數只放 Inspector，導致程式碼預設值被覆蓋
- 把遊戲邏輯寫進 MonoBehaviour，使其無法測試

────────────── 成功指標（完成定義）──────────────

- Play Mode 零 Console 紅色錯誤
- 零 "Invalid state transition" 警告
- 全流程跑通：Start 畫面 → Space 開始 → 蛇可控制 → 吃食物成長加分 → 撞牆/撞自己 GameOver → 可 Restart
- 亮黃色粗邊框清晰可見
- 方向鍵響應在一個 tick（200ms）內
- 可 Build 為 Windows / macOS standalone

請完整一次到位實作以上所有內容，不要分批。
```

> 💡 **提示：** 這份參考技術規格會在後續模組被引用：模組 03（需求）、模組 04（設計，含反模式檢查清單）、模組 05（任務）都會以它作為 Kiro Spec 各階段的輸入基礎。模組 10 則會針對其中的 Core 層撰寫屬性測試。

---

### AI 輔助快速原型開發

除了 Kiro Spec 的結構化工作流之外，你還可以透過 Kiro Power + MCP 使用自然語言快速建立遊戲原型。這在企劃初期驗證想法時特別有用，能大幅縮短從概念到可視化原型的時間：

- **從概念圖/參考圖直接建構場景原型** — 將手繪草稿或參考截圖提供給 Kiro，自動分析圖片中的元素並在 Unity 場景中建立對應的 GameObject 佈局
- **自動生成佔位資源（Sprite、音效、動畫）加速原型開發** — 無需等待美術資源到位，直接用自然語言描述需要的視覺與聽覺效果，即時生成可用的佔位資源
- **將 Figma UI 設計稿轉換為 Unity Canvas 佈局** — 描述 UI 設計結構，自動建立對應的 Canvas 階層與 Layout 設定

這些能力全部透過 Kiro Power + MCP 實現，無需離開 IDE 即可完成。

**範例：將 Figma UI 設計稿轉換為 Unity Canvas 佈局**

```
請將以下 Figma 設計稿的 UI 結構轉換為 Unity Canvas 佈局。設計稿包含：頂部分數顯示區（左對齊當前分數、右對齊最高分）、中央遊戲區域、底部暫停按鈕。請建立對應的 Canvas 階層結構並設定 Anchor 與 Layout。
```

> 💡 **提示：** 在後續的模組 06（場景建構）與模組 07（資源管理）中，你將實際體驗這些快速原型開發能力。

---

## 自我檢核清單

完成本模組後，請確認以下項目：

- [ ] 我理解遊戲 PM 的核心職責（定義願景、拆解需求、協調技術、管理任務、驗收品質）
- [ ] 我理解 PM 各職責如何對應到 Kiro Spec 的 Requirements → Design → Tasks 工作流
- [ ] 我已閱讀並理解 Game Design Brief 的五大章節結構（遊戲概念、目標受眾、核心機制、主要功能列表、成功指標）
- [ ] 我已複製 Game Design Brief 範本，準備作為後續 Kiro Spec 工作流的輸入
- [ ] 我已閱讀 Reference Technical Spec（參考技術規格），理解其四大要素：技術約束、成功指標、反模式、提示技巧
- [ ] 我理解為何「內嵌約束的精確規格」是 AI 產出高品質程式碼的關鍵
- [ ] 我理解如何將功能列表拆解為具體實作項目
- [ ] 我理解如何依據相依性與優先級排定開發順序
- [ ] 我理解每個功能項目將如何對應到 Requirements 階段的需求項目
- [ ] 我理解如何透過 Kiro Power + MCP 進行快速原型開發（參考圖建構場景、生成佔位資源、Figma 轉 Unity UI）

---

## 導航

[← 上一模組：Kiro Power 安裝與 MCP 連線](01-kiro-power-setup.md) | [返回主目錄](../README.md) | [下一模組：使用 Kiro Spec 定義需求 →](03-spec-requirements.md)
