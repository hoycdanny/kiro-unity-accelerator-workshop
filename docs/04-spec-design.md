# 模組 04：使用 Kiro Spec 進行技術設計（Design 階段）

[← 返回主目錄](../README.md)

> 📍 遊戲 PM 時間軸：**技術設計**

| 預估時間 | 難度等級 | 前置模組 |
|----------|----------|----------|
| 30 分鐘  | 🟡 中級  | [03 - 使用 Kiro Spec 定義需求](03-spec-requirements.md) |

## 學習目標

- 理解 Design 階段在 Kiro Spec 三階段工作流中的定位與輸入條件
- 學會從已完成的需求文件進入 Design 階段的操作流程
- 掌握以自然語言觸發技術設計文件生成的方法
- 理解設計文件的核心內容：架構決策、資料流、介面設計
- 學會定義 Unity 專案的場景結構、腳本架構與資源組織
- 學會使用需求追溯矩陣審閱設計文件的完整性
- 掌握以自然語言修改設計文件的技巧

---

## Design 階段在 Kiro Spec 工作流中的定位

Design 階段是 Kiro Spec 三階段工作流的第二階段，負責將需求文件轉化為具體的技術實現方案：

```mermaid
flowchart LR
    R[📋 Requirements<br/>需求定義] -->|輸入| D[🏗️ Design<br/>技術設計]
    D -->|輸入| T[✅ Tasks<br/>任務建立]

    style R fill:#e8f5e9,stroke:#4caf50
    style D fill:#fff3e0,stroke:#ff9800,stroke-width:3px
    style T fill:#e3f2fd,stroke:#2196f3
```

| 項目 | 說明 |
|------|------|
| 輸入 | 已完成的需求文件（requirements.md） |
| 輸出 | 技術設計文件（design.md） |
| 核心任務 | 將「做什麼」轉化為「怎麼做」 |
| PM 角色 | 協調技術實現，確認方案可行性 |

**進入 Design 階段的前提條件：**

- 需求文件已完成且通過審閱
- 每條需求皆具備明確的驗收條件
- 需求項目之間無衝突或矛盾

---

## 步驟 1：確認需求文件完成狀態

**目標：** 在進入 Design 階段前，確認需求文件已完整定義所有功能需求。

**操作指引：**

1. 在 Kiro IDE 中開啟你的 Spec 資料夾（`.kiro/specs/你的專案名稱/`）
2. 開啟 `requirements.md` 檔案
3. 逐項確認以下檢查點：

**需求完成狀態檢查清單：**

| 檢查項目 | 確認方式 |
|----------|----------|
| 所有功能皆有對應需求項目 | 比對 Game Design Brief 的功能列表 |
| 每條需求有使用者故事 | 確認「身為...我想要...以便...」格式 |
| 每條需求有驗收條件 | 確認 EARS 模式的條件描述 |
| 需求間無衝突 | 檢查是否有互相矛盾的條件 |
| 需求可獨立驗證 | 確認每條需求可單獨測試 |

> 💡 **提示：** 若需求文件尚有不完整之處，請先回到上一模組完善需求定義，再進入 Design 階段。

---

## 步驟 2：進入 Design 階段

**目標：** 從已完成的需求文件觸發 Design 階段，生成技術設計文件。

**操作指引：**

1. 在 Kiro IDE 中開啟你的 Spec 資料夾
2. 確認 `requirements.md` 已存在且內容完整
3. 在 Kiro IDE 的聊天面板中，輸入以下自然語言描述來觸發 Design 生成

### Kiro Spec 輸入：Design 階段

在 Kiro IDE 中觸發 Design 生成時，複製以下完整內容作為輸入描述：

```
請根據目前的需求文件（requirements.md）生成技術設計文件。這是一款使用 Unity 2D 開發的貪食蛇遊戲，請在設計文件中包含以下內容：

1. 架構決策：說明選擇 Unity 2D、Grid-based 移動系統、Singleton GameManager 的技術選型理由
2. 資料流設計：描述遊戲核心迴圈的資料傳遞路徑，包含輸入處理、遊戲邏輯更新、渲染更新的流程
3. 介面設計：定義 UI 系統的結構，包含 HUD、遊戲結束面板、主選單的層級關係
4. Unity 場景結構：定義 Scene 層級組織與場景切換邏輯
5. 腳本架構：定義各 MonoBehaviour 類別的職責劃分與互動關係
6. 資源組織：定義 Assets 資料夾的分類結構與命名規則

請確保每個設計元素都能追溯到對應的需求項目，並提供需求追溯矩陣。
```

**預期結果：**

- Kiro IDE 生成 `design.md` 檔案
- 設計文件包含架構決策、資料流、介面設計等章節
- 每個設計元素可追溯到對應的需求項目

---

## 步驟 3：理解設計文件內容

**目標：** 了解生成的設計文件各章節的內容與用途。

以下是 2D 貪食蛇遊戲的設計文件範例內容，展示各章節應包含的資訊：

### 3.1 架構決策

設計文件的架構決策章節記錄了關鍵的技術選型與理由：

| 決策 | 選擇 | 理由 |
|------|------|------|
| 遊戲引擎 | Unity 2D | 跨平台支援、豐富的 2D 工具鏈、社群資源充足 |
| 移動系統 | Grid-based（格狀移動） | 貪食蛇的經典移動模式，邏輯簡單明確，碰撞判定精確 |
| 遊戲管理 | Singleton GameManager | 集中管理遊戲狀態，避免多個管理器間的通訊複雜度 |
| 資料儲存 | PlayerPrefs | 僅需儲存最高分，無需複雜的存檔系統 |
| UI 框架 | Unity UI (uGUI) | 內建支援、Canvas 系統適合 2D 遊戲 UI |
| 時間控制 | 自訂 Timer + InvokeRepeating | 蛇的移動需要固定間隔而非每幀更新，確保遊戲節奏可控 |

### 3.2 資料流設計

遊戲核心迴圈的資料傳遞路徑：

```mermaid
flowchart TD
    Input[🎮 輸入處理<br/>InputManager] -->|方向指令| Logic[🧠 遊戲邏輯<br/>SnakeController]
    Logic -->|移動結果| Collision[💥 碰撞偵測<br/>CollisionDetector]
    Collision -->|碰撞事件| State[📊 狀態管理<br/>GameManager]
    State -->|狀態更新| UI[🖥️ UI 更新<br/>UIManager]
    Logic -->|位置更新| Render[🎨 渲染更新<br/>SpriteRenderer]
    
    Food[🍎 食物系統<br/>FoodSpawner] -->|食物位置| Collision
    Collision -->|吃到食物| Score[🏆 計分系統<br/>ScoreManager]
    Score -->|分數更新| UI
```

**資料流說明：**

| 階段 | 輸入 | 處理 | 輸出 |
|------|------|------|------|
| 輸入處理 | 鍵盤方向鍵事件 | 驗證方向合法性（不可反向） | 有效的移動方向 |
| 遊戲邏輯 | 移動方向 + 當前位置 | 計算新頭部位置、更新身體段落 | 蛇的新位置陣列 |
| 碰撞偵測 | 蛇頭新位置 | 檢查邊界碰撞、自身碰撞、食物碰撞 | 碰撞事件類型 |
| 狀態管理 | 碰撞事件 | 判斷遊戲是否結束、是否得分 | 遊戲狀態更新 |
| UI 更新 | 遊戲狀態 + 分數 | 更新 HUD 顯示、切換面板 | 畫面呈現 |

### 3.3 介面設計

UI 系統的層級結構定義：

```
Canvas (Screen Space - Overlay)
├── HUD Panel（遊戲進行中顯示）
│   ├── Score Text（當前分數）
│   ├── High Score Text（歷史最高分）
│   └── Pause Button（暫停按鈕）
├── Game Over Panel（遊戲結束顯示）
│   ├── Game Over Title（遊戲結束標題）
│   ├── Final Score Text（最終分數）
│   ├── High Score Text（最高分紀錄）
│   ├── Restart Button（重新開始按鈕）
│   └── Main Menu Button（返回主選單按鈕）
└── Main Menu Panel（主選單顯示）
    ├── Game Title（遊戲標題）
    ├── Start Button（開始遊戲按鈕）
    └── Difficulty Selector（難度選擇，P2 功能）
```

---

## 步驟 4：理解 Unity 專案設計

**目標：** 了解設計文件中 Unity 專案特有的設計內容：場景結構、腳本架構、資源組織。

### 4.1 場景結構（Scene Hierarchy）

設計文件定義了遊戲的場景組織與切換邏輯：

**場景清單：**

| 場景名稱 | 用途 | 載入方式 |
|----------|------|----------|
| MainMenu | 主選單與設定 | 遊戲啟動時載入 |
| GamePlay | 核心遊戲玩法 | 從主選單切換 |

**GamePlay 場景層級結構：**

```
GamePlay Scene
├── --- Managers ---
│   ├── GameManager（遊戲狀態管理）
│   ├── ScoreManager（計分管理）
│   └── AudioManager（音效管理，P2）
├── --- Environment ---
│   ├── Grid（格狀場地）
│   │   └── Border（場地邊界）
│   └── Background（背景）
├── --- Gameplay ---
│   ├── Snake（蛇物件）
│   │   ├── Head（蛇頭）
│   │   └── Body Container（身體段落容器）
│   └── Food（食物物件）
├── --- UI ---
│   └── Canvas
│       ├── HUD Panel
│       └── Game Over Panel
└── --- Camera ---
    └── Main Camera
```

**場景切換邏輯：**

```mermaid
stateDiagram-v2
    [*] --> MainMenu: 遊戲啟動
    MainMenu --> GamePlay: 點擊開始遊戲
    GamePlay --> GamePlay: 點擊重新開始
    GamePlay --> MainMenu: 點擊返回主選單
```

### 4.2 腳本架構（MonoBehaviour 類別職責）

設計文件定義了各腳本的職責劃分：

| 類別名稱 | 職責 | 主要方法 | 依賴 |
|----------|------|----------|------|
| GameManager | 管理遊戲狀態（開始、進行、暫停、結束） | StartGame(), PauseGame(), GameOver() | ScoreManager, UIManager |
| SnakeController | 控制蛇的移動邏輯與身體成長 | Move(), Grow(), SetDirection() | GameManager |
| InputHandler | 偵測玩家輸入並轉換為方向指令 | Update() 中偵測方向鍵 | SnakeController |
| FoodSpawner | 管理食物的生成與重生 | SpawnFood(), GetRandomEmptyCell() | GameManager |
| CollisionDetector | 偵測碰撞事件並通知相關系統 | CheckWallCollision(), CheckSelfCollision() | GameManager, ScoreManager |
| ScoreManager | 管理分數計算與最高分記錄 | AddScore(), SaveHighScore(), LoadHighScore() | — |
| UIManager | 管理所有 UI 面板的顯示與更新 | UpdateScore(), ShowGameOver(), ShowMainMenu() | ScoreManager, GameManager |

**類別互動關係：**

```mermaid
classDiagram
    class GameManager {
        +GameState currentState
        +StartGame()
        +PauseGame()
        +GameOver()
    }
    class SnakeController {
        +List~Vector2Int~ bodyPositions
        +Move()
        +Grow()
        +SetDirection()
    }
    class InputHandler {
        +Update()
        -ValidateDirection()
    }
    class FoodSpawner {
        +SpawnFood()
        +GetRandomEmptyCell()
    }
    class ScoreManager {
        +int currentScore
        +int highScore
        +AddScore()
        +SaveHighScore()
    }
    class UIManager {
        +UpdateScore()
        +ShowGameOver()
        +ShowMainMenu()
    }

    InputHandler --> SnakeController: 傳遞方向
    SnakeController --> GameManager: 通知碰撞
    GameManager --> UIManager: 狀態變更通知
    GameManager --> ScoreManager: 重置/儲存分數
    FoodSpawner --> GameManager: 食物被吃事件
    ScoreManager --> UIManager: 分數更新
```

### 4.3 資源組織（Assets 資料夾結構）

設計文件定義了 Assets 資料夾的分類規則：

```
Assets/
├── Scenes/
│   ├── MainMenu.unity
│   └── GamePlay.unity
├── Scripts/
│   ├── Managers/
│   │   ├── GameManager.cs
│   │   ├── ScoreManager.cs
│   │   └── AudioManager.cs
│   ├── Gameplay/
│   │   ├── SnakeController.cs
│   │   ├── InputHandler.cs
│   │   ├── FoodSpawner.cs
│   │   └── CollisionDetector.cs
│   └── UI/
│       └── UIManager.cs
├── Prefabs/
│   ├── SnakeHead.prefab
│   ├── SnakeBody.prefab
│   └── Food.prefab
├── Sprites/
│   ├── Snake/
│   │   ├── head.png
│   │   └── body.png
│   ├── Food/
│   │   └── food.png
│   └── UI/
│       └── background.png
├── Audio/（P2 功能）
│   ├── SFX/
│   │   ├── eat.wav
│   │   └── gameover.wav
│   └── BGM/
│       └── gameplay.mp3
└── Materials/
    └── Grid/
        └── GridMaterial.mat
```

**命名規則：**

| 類型 | 規則 | 範例 |
|------|------|------|
| 場景 | PascalCase | MainMenu, GamePlay |
| 腳本 | PascalCase | GameManager, SnakeController |
| Prefab | PascalCase | SnakeHead, Food |
| 圖片 | lowercase | head.png, food.png |
| 音效 | lowercase | eat.wav, gameover.wav |
| 資料夾 | PascalCase | Scripts, Prefabs, Sprites |

---

## 步驟 5：使用需求追溯矩陣審閱設計文件

**目標：** 透過需求追溯矩陣，逐項確認每條需求皆有對應的技術設計方案。

需求追溯矩陣是確保設計完整性的關鍵工具。以下是 2D 貪食蛇遊戲的追溯矩陣範例：

### 需求追溯矩陣

| 需求項目 | 需求描述 | 對應設計元素 | 涵蓋狀態 |
|----------|----------|-------------|----------|
| F1 蛇的移動與控制 | 方向鍵控制蛇的移動方向，固定速度前進 | SnakeController.Move(), InputHandler, Grid-based 移動系統 | ✅ 已涵蓋 |
| F2 食物生成系統 | 隨機在空白格生成食物，吃到後重新生成 | FoodSpawner.SpawnFood(), GetRandomEmptyCell() | ✅ 已涵蓋 |
| F3 碰撞偵測系統 | 偵測蛇頭與邊界、自身的碰撞 | CollisionDetector.CheckWallCollision(), CheckSelfCollision() | ✅ 已涵蓋 |
| F4 計分系統 | 記錄當局分數與歷史最高分 | ScoreManager.AddScore(), SaveHighScore(), PlayerPrefs | ✅ 已涵蓋 |
| F5 遊戲 UI | 顯示分數、遊戲結束畫面、重新開始按鈕 | UIManager, Canvas 層級結構, HUD/GameOver Panel | ✅ 已涵蓋 |
| F6 遊戲狀態管理 | 管理遊戲開始、進行中、暫停、結束 | GameManager.currentState, StartGame(), PauseGame(), GameOver() | ✅ 已涵蓋 |
| F7 音效回饋 | 吃食物音效、遊戲結束音效 | AudioManager, Audio/ 資料夾結構 | ✅ 已涵蓋（P2） |
| F8 難度等級選擇 | 提供不同初始速度的難度選項 | Main Menu Panel → Difficulty Selector | ✅ 已涵蓋（P2） |

**審閱步驟：**

1. 逐行檢查每個需求是否有對應的設計元素
2. 確認「涵蓋狀態」欄位全部為 ✅
3. 若發現 ❌ 未涵蓋的需求，需補充對應的設計方案
4. 確認設計元素的粒度足以指導後續任務拆解

> 💡 **提示：** 需求追溯矩陣不僅用於審閱，也是後續 Tasks 階段拆解任務的重要參考。每個設計元素都將對應到一個或多個開發任務。

---

## 步驟 5.5：在設計中採用可測試的分層架構

**目標：** 讓設計文件不只描述「有哪些腳本」，更要規範「邏輯如何分層」，使核心邏輯可被測試。

前面的腳本架構（步驟 4.2）列出了 MonoBehaviour 類別，但若所有遊戲邏輯都塞進 MonoBehaviour，程式碼將無法在不開 Unity 的情況下測試，AI 產出的經典 bug 也難以攔截。因此，**好的設計會將純邏輯抽離成獨立的 Core 層**：

| 層 | 命名空間 | 職責 | 可測試性 |
|----|----------|------|----------|
| Core | `SnakeGame.Core` | 純遊戲邏輯（方向驗證、碰撞判定、計分、食物放置） | 單元 + 屬性測試（EditMode） |
| Components | `SnakeGame.Components` | MonoBehaviour：驅動 Core、處理輸入、管理 FSM | 整合 / PlayMode |
| Rendering | `SnakeGame.Rendering` | 格盤繪製、顏色設定 | 視覺檢查 |
| UI | `SnakeGame.UI` | 面板切換、文字更新、按鈕回應 | 視覺 / 互動檢查 |

**相依方向：** UI / Rendering → Components → Core。**Core 層不得相依任何 MonoBehaviour 或 UnityEngine 執行期物件。**

> 📘 **深化模組：** 分層架構的完整原則、Core 層的正確性屬性，以及如何撰寫 Unity EditMode 屬性測試，請見 [模組 10 - 可測試架構與正確性驗證](10-testable-architecture.md)。建議在進入 Tasks 階段（模組 05）前先完成模組 10。

複製以下指令貼入 Kiro IDE，請 Kiro 在設計文件中採用分層架構：

```
請更新設計文件的腳本架構，採用四層分層架構：將純遊戲邏輯（方向有效性、碰撞判定、計分、食物放置）抽離為 SnakeGame.Core 命名空間下的純 C# 類別，不相依任何 MonoBehaviour 或 UnityEngine 執行期物件；MonoBehaviour 放在 SnakeGame.Components，僅負責驅動 Core 邏輯與管理生命週期；渲染相關放 SnakeGame.Rendering；UI 相關放 SnakeGame.UI。相依方向一律由上層指向下層。請在設計文件中為每一層列出對應的類別。
```

---

## 步驟 5.6：Unity 常見陷阱檢查清單（設計時查核）

**目標：** 在設計定案前，對照以下檢查清單，確保設計已規避 Unity 開發的經典陷阱。這些陷阱正是 AI 產出「能跑但品質差」遊戲的主因。

逐項確認你的設計文件已涵蓋對應的正確作法：

| 類別 | 陷阱（要避免） | 正確作法 | 查核 |
|------|----------------|----------|------|
| **Input System** | 使用 legacy `UnityEngine.Input`（會拋 InvalidOperationException） | 一律使用 `Keyboard.current.xxxKey.wasPressedThisFrame` 與 InputActionAsset 的 `Player/Move` performed callback | [ ] |
| **Script Execution Order** | 在其他元件的 `Awake()` 存取 `GameManager.Instance` | GameManager 於 `Awake()` 設定 static Instance；其他元件採 SubscribeToGameManager 模式（先 `-=` 再 `+=`、在 `OnEnable()` 與 `Start()` 皆呼叫、`OnDisable()` 取消訂閱） | [ ] |
| **狀態守衛** | 按鍵觸發狀態轉換時未檢查當前狀態，導致 "Invalid state transition" 警告 | Space 僅於 `Start` 生效、Escape 暫停僅於 `Playing`、Escape 恢復僅於 `Paused` | [ ] |
| **視覺參數硬編碼** | 關鍵視覺參數只放 Inspector / ScriptableObject，導致程式碼預設值被覆蓋 | 在程式碼硬編碼（邊框 `Color(1f,1f,0f,1f)`、線寬 `0.35f`），並以 `ColorConfig.CreateDefault()` 作為 runtime fallback | [ ] |
| **FSM 守衛** | FSM 同幀多次轉換或 Resume/Restart 流程錯亂 | 以 `_isTransitioning` 守衛重入並於 `LateUpdate` 重置、以 `IsRestarting` 旗標區分 Resume 與 Restart | [ ] |
| **可測試性** | 遊戲邏輯寫進 MonoBehaviour，無法測試 | 純邏輯抽離至 `SnakeGame.Core`，不相依 MonoBehaviour（見步驟 5.5） | [ ] |

> 💡 **PM 視角：** 把這份清單當成設計階段的「驗收門檻」。在請 Kiro 生成程式碼前，先確認設計已寫明這些約束——這正是模組 02 的 Reference Technical Spec 把它們全部前置寫入的原因。模組 08（建置驗收）會再用一次這份清單做建置前查核。

---

## 步驟 6：以自然語言修改設計文件

**目標：** 學會在設計文件不完整或需要調整時，以自然語言描述修改意圖。

當你審閱設計文件後發現需要修改，可以直接在 Kiro IDE 中以自然語言描述修改需求。以下是常見的修改情境與對應的自然語言指令：

### 情境 A：新增遺漏的設計元素

當需求追溯矩陣顯示某需求未被涵蓋時，複製以下指令貼入 Kiro IDE：

```
請在設計文件中新增「難度系統」的設計方案。需要定義一個 DifficultyManager 類別，負責管理三個難度等級（簡單、普通、困難），每個等級對應不同的蛇移動速度（簡單: 0.3秒/格、普通: 0.2秒/格、困難: 0.1秒/格）。難度選擇在主選單進行，選擇後透過 GameManager 傳遞給 SnakeController 調整移動間隔。
```

### 情境 B：修改現有架構決策

當你認為某個技術選型不適當時，複製以下指令貼入 Kiro IDE：

```
請將設計文件中的資料儲存方案從 PlayerPrefs 改為 JSON 檔案儲存。理由是未來可能需要儲存更多遊戲資料（如多個玩家的分數紀錄、遊戲設定偏好）。請新增一個 SaveManager 類別負責 JSON 序列化與反序列化，儲存路徑使用 Application.persistentDataPath。
```

### 情境 C：調整腳本架構

當你想要重新劃分類別職責時，複製以下指令貼入 Kiro IDE：

```
請將 CollisionDetector 的職責合併到 SnakeController 中。理由是碰撞偵測與蛇的移動邏輯緊密耦合，分開兩個類別反而增加通訊複雜度。請更新 SnakeController 的方法列表，加入 CheckCollision() 方法，並移除 CollisionDetector 類別。同時更新類別互動關係圖。
```

### 修改設計文件的最佳實踐

| 原則 | 說明 |
|------|------|
| 描述具體 | 明確指出要修改的元素名稱與位置 |
| 說明理由 | 解釋為什麼需要修改，幫助 AI 理解意圖 |
| 指定範圍 | 說明修改是局部更新還是需要連帶調整其他部分 |
| 保持一致 | 確認修改後的設計與其他部分不衝突 |

> 💡 **提示：** 修改設計文件後，記得重新檢查需求追溯矩陣，確認所有需求仍然被涵蓋。

---

## 自我檢核清單

完成本模組後，請確認以下項目：

- [ ] 我理解 Design 階段的輸入（需求文件）與輸出（設計文件）
- [ ] 我已確認需求文件完成狀態，並成功進入 Design 階段
- [ ] 我已使用自然語言描述觸發設計文件生成
- [ ] 我理解設計文件的三大核心內容：架構決策、資料流、介面設計
- [ ] 我理解 Unity 專案設計的三個面向：場景結構、腳本架構、資源組織
- [ ] 我已在設計中採用四層分層架構（Core / Components / Rendering / UI），並確認 Core 層不相依 MonoBehaviour
- [ ] 我已對照 Unity 常見陷阱檢查清單，確認設計規避了 Input System、初始化時序、狀態守衛、視覺參數硬編碼等陷阱
- [ ] 我已使用需求追溯矩陣審閱設計文件，確認所有需求皆有對應設計
- [ ] 我知道如何以自然語言修改設計文件（新增元素、修改決策、調整架構）
- [ ] 我理解修改設計文件後需重新檢查需求追溯矩陣

---

## 導航

[← 上一模組：使用 Kiro Spec 定義需求](03-spec-requirements.md) | [返回主目錄](../README.md) | [下一模組：使用 Kiro Spec 建立任務 →](05-spec-tasks.md)
