# Design Document

## Overview

本設計文件描述「Unity MCP Workshop」工作坊教學平台的技術架構與實作方案。該平台以 Markdown 文件為核心，存放於 Git 倉庫中，引導參與者（遊戲 PM 角色）從環境設定、Kiro Power 安裝、Unity MCP 連線，到使用 Kiro Spec 驅動開發流程完成遊戲規劃與實作。

### 設計目標

- 以 Markdown 為唯一教材格式，確保版本控制與協作便利性
- 模組化教材結構，支援獨立閱讀與循序漸進的學習路徑
- 提供清晰的導航系統，使參與者能快速定位所需內容
- 以遊戲 PM 時間軸作為敘事主線，串聯所有模組
- **Copy-Paste Ready（複製貼上即用）**：所有練習內容皆可直接複製貼上執行，參與者無需自行構思輸入內容
- **Constraint-First / Quality-First（約束優先、品質優先）**：教材中的可複製貼上素材皆內嵌技術約束、成功指標與反模式，使 AI 一次產出生產品質結果

### 核心設計原則：Copy-Paste Ready

本工作坊採用「複製貼上即用」作為核心設計原則。所有教材中的操作內容必須以可直接複製的形式呈現，參與者只需從教材中複製內容並貼上即可完成操作，無需自行構思任何輸入。

**此原則涵蓋以下範疇：**

1. **自然語言指令**：每個練習步驟中提供給 Kiro IDE 的自然語言指令，必須以 code block 或 blockquote 形式呈現完整可複製的文字
2. **設定檔內容**：所有設定檔（mcp.json、hook 檔案等）必須提供完整的檔案內容，參與者可直接複製整份檔案
3. **驗證指令**：所有用於驗證操作結果的終端指令，必須以 code block 形式呈現可直接貼上執行的完整指令
4. **Game Design Brief 範本**：遊戲企劃概要必須以預填完成的範例內容（如 2D 貪食蛇遊戲）呈現，參與者可直接複製使用
5. **Kiro Spec 工作流輸入**：所有觸發 Kiro Spec 各階段（Requirements / Design / Tasks）生成的自然語言描述，必須以可複製的完整文字提供

**設計理由：**
- 降低參與者的認知負擔，專注於理解工具能力而非構思輸入內容
- 確保所有參與者獲得一致的操作體驗與結果
- 減少因輸入差異導致的非預期錯誤，降低故障排除需求
- 加速工作坊進行節奏，避免參與者卡在「不知道該輸入什麼」的狀態

### 核心設計原則：Constraint-First / Quality-First（約束優先、品質優先）

本工作坊在「複製貼上即用」之上，再疊加「約束優先、品質優先」原則。教材所提供的可複製貼上素材（特別是 Reference_Technical_Spec、Kiro Spec 各階段輸入、正確性屬性測試程式碼）不再是模糊的功能描述，而是**已內嵌技術約束、可量測成功指標與反模式清單**的黃金標準範本。如此一來，參與者複製貼上後，AI 即能一次產出生產品質的程式碼，而非依賴多輪修補。

**此原則涵蓋以下範疇：**

1. **內嵌技術約束**：可複製素材於開頭即陳述所有硬性約束（如 Unity 6+ URP 2D、限定使用 Input System、Layered_Architecture 命名空間劃分、200ms tick、無 180° 反向、計分上限 999999 等）
2. **內嵌成功指標**：素材定義可量測的完成標準（即 Quality_Gate 的各項驗收指標）
3. **內嵌反模式**：素材明列應避免的 Unity 常見陷阱（Unity_Pitfall_Checklist），引導 AI 主動規避
4. **完整一次到位指示**：素材指示 AI 完整實作、不要分批，降低半成品與不一致的風險
5. **後設技能遷移（Meta_Skill）**：透過模糊輸入 vs Reference_Technical_Spec 的前後對照，教導參與者將「約束優先、成功指標優先、反模式感知」的撰寫能力遷移到任何未來專案

**設計理由：**
- 模糊輸入是 AI 產出低品質程式碼的主因；以約束優先的規格可顯著提升一次到位率
- 將「品質定義」前移到輸入端（規格與提示），而非事後靠人工除錯
- 使工作坊不僅教「如何操作工具」，更教「如何撰寫能驅動 AI 產出高品質結果的規格」這項可遷移的後設技能

### 設計決策

| 決策 | 選擇 | 理由 |
|------|------|------|
| 教材格式 | Markdown | 版本控制友善、跨平台、易於維護 |
| 存放方式 | Git 倉庫 | 支援協作、變更追蹤、分支管理 |
| 圖表工具 | Mermaid | 可嵌入 Markdown、無需外部工具 |
| 導航模式 | 頁內連結 + 模組間連結 | 簡單直覺、無需額外框架 |
| 難度標示 | Emoji + 文字標籤 | 視覺辨識度高、不依賴外部樣式 |
| 內容呈現 | Copy-Paste Ready | 所有操作內容可直接複製貼上，降低認知負擔 |
| 規格品質 | Constraint-First / Quality-First | 可複製素材內嵌約束、成功指標與反模式，使 AI 一次產出生產品質結果 |
| 可測試性 | Layered Architecture（Core 層無 MonoBehaviour 相依） | 純邏輯與 Unity 執行期物件分離，使核心邏輯可單元/屬性測試 |

## Architecture

### 系統架構概覽

本工作坊平台為純靜態內容系統，不涉及後端服務或資料庫。所有教材以 Markdown 文件形式組織於 Git 倉庫中。

```mermaid
graph TD
    subgraph Workshop Repository
        A[README.md<br/>主目錄頁面] --> B[docs/]
        B --> B1[00-prerequisites.md<br/>環境前置準備]
        B --> B2[01-kiro-power-setup.md<br/>Kiro Power 安裝與連線]
        B --> B3[02-game-pm-scenario.md<br/>情境導入]
        B --> B4[03-spec-requirements.md<br/>需求定義]
        B --> B5[04-spec-design.md<br/>技術設計]
        B --> B6[05-spec-tasks.md<br/>任務建立]
        B --> B7[06-exercise-scene.md<br/>場景建構練習]
        B --> B8[07-exercise-assets.md<br/>資源管理練習]
        B --> B9[08-exercise-build.md<br/>Build 與品質檢查]
        B --> B10[09-review.md<br/>成果整合與回顧]
        B --> B11[10-testable-architecture.md<br/>可測試架構與正確性驗證]
    end

    B5 -. 深化 .-> B11
    B11 -. 應用反模式清單 .-> B5
    B11 -. Quality Gate .-> B9

    subgraph External Tools
        C[Kiro IDE]
        D[Unity Editor]
        E[MCP Server]
    end

    C <-->|MCP Protocol| E
    E <-->|Unity API| D
```

### 教材與外部工具的關係

工作坊教材本身為靜態文件，但教材內容引導參與者操作以下外部工具：

```mermaid
sequenceDiagram
    participant P as Participant
    participant W as Workshop Docs
    participant K as Kiro IDE
    participant M as MCP Server
    participant U as Unity Editor

    P->>W: 閱讀教材步驟
    P->>K: 依指引操作 Kiro IDE
    K->>M: 透過 MCP Protocol 發送指令
    M->>U: 執行 Unity Editor 操作
    U-->>M: 回傳執行結果
    M-->>K: 顯示結果摘要
    P->>U: 驗證操作結果
    P->>W: 進入下一步驟
```

## Components and Interfaces

### 文件結構組件

#### 1. 主目錄頁面（README.md）

作為工作坊入口，提供所有模組的索引與概覽。

**介面定義：**
```markdown
# 工作坊標題

## 學習路徑圖
[Mermaid 流程圖：模組相依關係]

## 模組列表
| 模組 | 標題 | 簡介 | 預估時間 | 難度 |
|------|------|------|----------|------|
| 00   | ...  | ...  | XX 分鐘  | 初級 |
```

#### 2. 模組頁面（docs/XX-module-name.md）

每個模組遵循統一的頁面結構。

**介面定義：**
```markdown
# 模組標題

[← 返回主目錄](../README.md)

> 📍 遊戲 PM 時間軸：{階段名稱}

| 預估時間 | 難度等級 | 前置模組 |
|----------|----------|----------|
| XX 分鐘  | 初級/中級/進階 | [模組名稱](連結) |

## 學習目標
- ...

## 內容主體
...

## 自我檢核清單
- [ ] 檢核項目 1
- [ ] 檢核項目 2

## 導航
[← 上一模組](連結) | [返回主目錄](../README.md) | [下一模組 →](連結)
```

#### 3. 練習步驟組件

練習模組中的每個步驟遵循統一格式。所有輸入內容必須以可直接複製的形式呈現。

**介面定義：**
```markdown
### 步驟 N：{步驟標題}

**目標：** {步驟目標描述}

**操作指引：**
1. {具體操作步驟}

**複製以下指令貼入 Kiro IDE：**
```
{完整的自然語言指令，可直接複製貼上}
```

**驗證操作：**
複製以下指令在終端執行：
```bash
{完整的驗證指令，可直接複製貼上執行}
```

**預期結果：**
- {可驗證的結果描述}

**故障排除：**
<details>
<summary>常見問題</summary>

| 問題 | 原因 | 解決方案 |
|------|------|----------|
| ...  | ...  | ...      |

</details>
```

**Copy-Paste Ready 規則：**
- `自然語言指令` 區塊必須包含完整可執行的指令文字，不得使用 `{placeholder}` 佔位符
- `驗證指令` 區塊必須包含可直接在終端貼上執行的完整指令
- 若步驟需要建立或修改檔案，必須提供完整的檔案內容 code block

#### 4. 檢查清單組件

用於前置準備驗證與成果檢核。所有驗證指令必須可直接複製執行。

**介面定義：**
```markdown
## 檢查清單

- [ ] {項目描述}
  - 驗證方式：複製以下指令執行
    ```bash
    {完整可複製的驗證指令}
    ```
  - 預期結果：{預期輸出}
```

#### 5. 設定檔組件

用於呈現需要建立或修改的設定檔。所有設定檔必須提供完整內容，參與者可直接複製整份檔案。

**介面定義：**
```markdown
### 設定檔：{檔案名稱}

**檔案路徑：** `{完整檔案路徑}`

建立此檔案並貼入以下完整內容：

```json
{完整的設定檔內容，無佔位符}
```
```

#### 6. Kiro Spec 工作流輸入組件

用於呈現觸發 Kiro Spec 各階段生成的自然語言描述。參與者可直接複製貼入 Kiro IDE。

**介面定義：**
```markdown
### Kiro Spec 輸入：{階段名稱}

在 Kiro IDE 中觸發 {階段名稱} 生成時，複製以下內容作為輸入描述：

```
{完整的自然語言描述，可直接複製貼入 Kiro IDE 作為 Spec 生成的輸入}
```
```

#### 7. Game Design Brief 範本組件

用於呈現預填完成的遊戲企劃概要。參與者可直接複製整份範本使用。

**介面定義：**
```markdown
### Game Design Brief

複製以下完整的遊戲企劃概要：

```markdown
# 遊戲企劃概要：{遊戲名稱}

## 遊戲概念
{預填的完整遊戲概念描述}

## 目標受眾
{預填的目標受眾描述}

## 核心機制
{預填的核心機制描述}

## 主要功能列表
{預填的功能列表}

## 成功指標
{預填的成功指標}
```
```

#### 8. Reference Technical Spec 組件（黃金標準範本）

用於呈現已內嵌技術約束、成功指標、反模式與提示技巧的完整參考技術規格。此為「約束優先、品質優先」原則的核心載體，置於情境導入模組（02），並由 Spec 各階段模組（03/04/05）以可複製貼上的形式引用。參與者可直接整份複製作為 Game Design Brief 與 Kiro Spec 各階段輸入。

**介面定義：**
```markdown
### Reference Technical Spec（參考技術規格．黃金標準範本）

> 複製整份內容作為遊戲規格輸入；本範本不含佔位符，可直接執行。

#### 技術約束（Constraints）
- {完整列出所有硬性約束：Unity 6+ URP 2D、限定 Input System、四層命名空間、20x20 置中格盤、200ms tick、無 180° 反向、輸入緩衝上限 1、計分規則、PlayerPrefs 高分、邊界與自身碰撞、狀態機轉換}

#### 成功指標（Success Metrics）
- {對應 Quality Gate 的可量測完成標準}

#### 反模式（Anti-Patterns，務必避免）
- {對應 Unity Pitfall Checklist 的高風險項目}

#### 提示技巧（Prompt Techniques）
- 於開頭陳述所有約束、定義成功指標、列出反模式，並指示 AI 完整一次到位實作、不要分批

#### 各階段可複製輸入
- Requirements 階段輸入：{完整可複製文字}
- Design 階段輸入：{完整可複製文字}
- Tasks 階段輸入：{完整可複製文字}
```

**Copy-Paste Ready 規則：**
- 整份範本不得包含 `{placeholder}` 佔位符，必須為可直接執行的完整內容
- 技術約束、成功指標、反模式三要素皆須齊備（對應需求 17 的後設技能三要素）

#### 9. Correctness Property 測試組件

用於呈現針對 Core_Layer 的正確性屬性與其可直接複製貼上的 Unity EditMode 屬性測試程式碼。置於可測試架構模組（10）。

**介面定義：**
```markdown
### 正確性屬性：{屬性名稱}

**描述：** {屬性的自然語言描述}

**形式化陳述：** 對所有 {輸入}，{恆成立的條件}

**測試目標：** {Core 層的類別/方法，如 InputValidator.IsValidDirectionChange}

**複製以下 EditMode 屬性測試程式碼：**
```csharp
{完整可執行的屬性測試程式碼，含至少 100 次隨機輸入迭代}
```
```

#### 10. Unity Pitfall Checklist 組件

用於呈現可勾選的 Unity 常見陷阱檢查清單。設計模組（04）引用作為設計時的反模式查核；Build 與品質檢查模組（08）引用作為驗收前查核。

**介面定義：**
```markdown
## Unity 常見陷阱檢查清單

| 類別 | 陷阱 | 正確作法 | 查核 |
|------|------|----------|------|
| Input System | 使用 legacy UnityEngine.Input | 一律使用 Keyboard.current.xxxKey.wasPressedThisFrame 與 InputActionAsset | [ ] |
| Script Execution Order | 於自身 Awake 存取 GameManager.Instance | GameManager 於 Awake 設定 static Instance；其他元件採 SubscribeToGameManager 模式（先 -= 再 +=、OnEnable 與 Start 皆呼叫、OnDisable 取消訂閱） | [ ] |
| 狀態守衛 | 輸入觸發的狀態轉換未加守衛 | Space 僅於 Start 生效、Escape 暫停僅於 Playing、Escape 恢復僅於 Paused | [ ] |
| 視覺參數硬編碼 | 關鍵視覺參數僅依賴 Inspector/ScriptableObject | 程式碼硬編碼（邊框 Color(1,1,0,1)、寬度 0.35），並以 ColorConfig.CreateDefault() 作為執行期後備 | [ ] |
| FSM 守衛 | FSM 重入或重新開始流程錯亂 | 以 _isTransitioning 守衛重入並於 LateUpdate 重置、以 IsRestarting 旗標處理重新開始 | [ ] |
```

#### 11. Quality Gate 組件（完成定義）

用於呈現可勾選的品質關卡驗收指標。置於 Build 與品質檢查模組（08），作為遊戲是否達生產品質的判定標準。

**介面定義：**
```markdown
## Quality Gate（完成定義．Definition of Done）

| 驗收指標 | 驗證步驟 | 預期結果 | 查核 |
|----------|----------|----------|------|
| Play Mode Console 無紅色錯誤 | {驗證步驟} | 無任何紅色錯誤 | [ ] |
| 無 Invalid state transition 警告 | {驗證步驟} | Console 無此警告 | [ ] |
| 完整遊玩流程可運作 | Start→Space→遊玩→吃食物/成長/計分→碰撞→GameOver→Restart | 全流程順暢 | [ ] |
| 亮黃色邊框可見 | {驗證步驟} | 邊框清晰可見 | [ ] |
| 方向輸入於一個 tick（200ms）內反應 | {驗證步驟} | 即時反應 | [ ] |
| 可成功 Build 至 standalone | {驗證步驟} | Windows 或 macOS Build 成功 | [ ] |
```

### 模組間介面

模組之間透過 Markdown 連結建立導航關係：

| 來源模組 | 目標模組 | 關係類型 |
|----------|----------|----------|
| README.md | 所有模組 | 索引 |
| 00-prerequisites | 01-kiro-power-setup | 前置 → 後續 |
| 01-kiro-power-setup | 02-game-pm-scenario | 前置 → 後續 |
| 02-game-pm-scenario | 03-spec-requirements | 前置 → 後續 |
| 03-spec-requirements | 04-spec-design | 前置 → 後續 |
| 04-spec-design | 05-spec-tasks | 前置 → 後續 |
| 05-spec-tasks | 06-exercise-scene | 前置 → 後續 |
| 06-exercise-scene | 07-exercise-assets | 前置 → 後續 |
| 07-exercise-assets | 08-exercise-build | 前置 → 後續 |
| 08-exercise-build | 09-review | 前置 → 後續 |
| 04-spec-design | 10-testable-architecture | 前置 → 深化（建議） |
| 10-testable-architecture | 05-spec-tasks | 深化 → 後續（建議） |
| 02-game-pm-scenario | 03/04/05（Spec 各階段） | 引用 Reference Technical Spec |
| 10-testable-architecture | 08-exercise-build | 引用 Quality Gate |

## 範例遊戲分層架構（Snake Reference）— 教學內容

> 本節描述工作坊**教材所教授**的範例遊戲分層架構。請注意：工作坊平台本身仍為靜態 Markdown 教材，此分層架構是教材引導參與者於 Unity 專案中採用的設計，並非工作坊平台自身的架構。

新增模組 **`docs/10-testable-architecture.md`（可測試架構與正確性驗證）** 統整教學以下內容（對應需求 12、13）：

1. Layered_Architecture 的分層原則與相依方向
2. 以貪食蛇範例示範四層命名空間劃分
3. 為 Core_Layer 定義 Correctness_Property 並以 Property_Based_Test 於 Unity EditMode 驗證
4. 功能歸入正確分層的判斷準則與檢核清單

此模組在學習路徑中作為模組 04（技術設計）的深化，並於實作與驗收（08）中應用其 Quality Gate 與反模式清單。

### 分層原則與相依方向

```mermaid
graph TD
    UI[SnakeGame.UI<br/>UIManager, StartPanel, PausePanel, GameOverPanel]
    Rendering[SnakeGame.Rendering<br/>GridRenderer, ColorConfig]
    Components[SnakeGame.Components<br/>GameManager, SnakeController, InputController,<br/>FoodSpawner, ScoreManager, CollisionDetector, PauseHandler]
    Core[SnakeGame.Core（純邏輯）<br/>GameState, Direction, GridConfig, SnakeGrid,<br/>CollisionChecker, FoodPlacer, InputValidator, ScoreCalculator]

    UI --> Components
    Rendering --> Components
    Components --> Core
```

**相依規則：**
- 相依方向一律由上層指向下層：UI / Rendering → Components → Core
- **Core_Layer 不得相依任何 MonoBehaviour 或 UnityEngine 執行期物件**，僅含純資料與純函式邏輯
- Core_Layer 因此可在 Unity EditMode 測試中以單元測試與屬性測試獨立驗證，無需進入 Play Mode 或實例化 GameObject

### 各層職責

| 層 | 命名空間 | 主要類別 | 職責 | 可測試性 |
|----|----------|----------|------|----------|
| Core | SnakeGame.Core | GameState、Direction、GridConfig、SnakeGrid、CollisionChecker、FoodPlacer、InputValidator、ScoreCalculator | 純遊戲邏輯：格盤狀態、方向有效性、碰撞判定、食物放置、計分 | 單元測試 + 屬性測試（EditMode） |
| Components | SnakeGame.Components | GameManager、SnakeController、InputController、FoodSpawner、ScoreManager、CollisionDetector、PauseHandler | MonoBehaviour 行為：驅動 Core 邏輯、處理輸入、管理 FSM 與生命週期 | 整合測試 / PlayMode（選用） |
| Rendering | SnakeGame.Rendering | GridRenderer、ColorConfig | 視覺呈現：格盤與邊框繪製、顏色設定（含硬編碼後備） | 視覺檢查 |
| UI | SnakeGame.UI | UIManager、StartPanel、PausePanel、GameOverPanel | 介面面板與狀態切換顯示 | 視覺/互動檢查 |

Core 層的純邏輯類別（如 InputValidator、CollisionChecker、ScoreCalculator、FoodPlacer）即為 Correctness_Property 的測試目標，於模組 10 以屬性測試驗證其在所有有效輸入下恆成立。

## Data Models

### 模組元資料結構

每個模組頁面頂部的元資料以 Markdown 表格呈現：

```
ModuleMetadata:
  id: string              # 模組編號（00-10）
  title: string           # 模組標題
  description: string     # 1-3 句簡介
  estimatedTime: number   # 預估完成時間（分鐘）
  difficulty: enum        # "初級" | "中級" | "進階"
  prerequisites: string[] # 前置模組 ID 列表
  timelinePhase: string   # 遊戲 PM 時間軸階段名稱
```

### 模組內容結構

```
ModuleContent:
  learningObjectives: string[]     # 學習目標列表
  sections: Section[]              # 內容段落
  exercises: Exercise[]            # 練習步驟（僅練習模組）
  configFiles: ConfigFileContent[] # 需建立的設定檔（完整可複製內容）
  specInputs: KiroSpecInput[]      # Kiro Spec 工作流輸入（完整可複製）
  gameDesignBrief: GameDesignBrief # 預填的遊戲企劃概要（僅情境導入模組）
  checklist: ChecklistItem[]       # 自我檢核清單
  troubleshooting: TroubleshootingEntry[]  # 故障排除（選用）
  navigation: NavigationLinks      # 導航連結
```

### 練習步驟結構

```
Exercise:
  stepNumber: number          # 步驟編號
  title: string               # 步驟標題
  objective: string           # 步驟目標
  instructions: string[]      # 操作步驟列表
  copyPasteCommand: string    # 可直接複製貼入 Kiro IDE 的完整自然語言指令（必填）
  verificationCommand: string # 可直接複製執行的驗證指令（必填）
  expectedResult: string[]    # 預期結果描述
  troubleshooting: TroubleshootingEntry[]  # 故障排除
```

### 設定檔內容結構

```
ConfigFileContent:
  fileName: string            # 檔案名稱（如 mcp.json）
  filePath: string            # 完整檔案路徑
  fullContent: string         # 完整的檔案內容（可直接複製）
  description: string         # 檔案用途說明
```

### Kiro Spec 輸入結構

```
KiroSpecInput:
  phase: enum                 # "requirements" | "design" | "tasks"
  description: string         # 階段說明
  copyPasteInput: string      # 可直接複製貼入的完整自然語言描述（必填）
  expectedOutput: string      # 預期生成結果的概述
```

### Game Design Brief 結構

```
GameDesignBrief:
  gameName: string            # 遊戲名稱（如「2D 貪食蛇」）
  concept: string             # 預填的遊戲概念（完整可複製）
  targetAudience: string      # 預填的目標受眾（完整可複製）
  coreMechanics: string       # 預填的核心機制（完整可複製）
  featureList: string[]       # 預填的功能列表（完整可複製）
  successMetrics: string[]    # 預填的成功指標（完整可複製）
```

### 故障排除條目結構

```
TroubleshootingEntry:
  problem: string       # 問題描述
  cause: string         # 原因說明
  solution: string      # 解決方案
```

### 檢查清單項目結構

```
ChecklistItem:
  description: string              # 項目描述
  verificationCommand: string      # 可直接複製執行的驗證指令
  expectedOutput: string           # 預期結果
```

### 學習路徑圖結構

```
LearningPath:
  modules: ModuleMetadata[]           # 所有模組元資料
  dependencies: Dependency[]          # 模組相依關係
  suggestedOrder: string[]            # 建議完成順序（模組 ID）

Dependency:
  from: string    # 前置模組 ID
  to: string      # 後續模組 ID
  type: "required" | "recommended"
```

### 進階學習資源結構

```
AdvancedResource:
  name: string              # 資源名稱
  description: string       # 用途說明
  learningScenario: string  # 對應學習情境
  category: "tool" | "steering-file"  # 資源類別
```

### 延伸路徑結構

```
ExtensionPath:
  title: string              # 路徑標題
  objective: string          # 目標說明
  requiredSkills: string[]   # 所需額外技能
  resources: string[]        # 推薦學習資源
```

### Reference Technical Spec 結構（教學素材）

```
ReferenceTechnicalSpec:
  gameName: string           # 範例遊戲名稱（如「2D 貪食蛇」）
  constraints: string[]      # 內嵌技術約束（Unity 6+ URP 2D、Input System 限定、四層命名空間、20x20 置中格盤、200ms tick、無 180° 反向、輸入緩衝上限 1、計分規則、PlayerPrefs 高分、邊界與自身碰撞、狀態機轉換）
  successMetrics: string[]   # 內嵌可量測成功指標（對應 Quality Gate）
  antiPatterns: string[]     # 內嵌反模式清單（對應 Unity Pitfall Checklist）
  promptTechniques: string[] # 提示技巧（陳述約束、定義成功指標、列出反模式、指示一次到位實作）
  copyPasteFullText: string  # 完整可直接複製貼上的範本全文（無佔位符）
  perPhaseInputs:            # 拆解為 Kiro Spec 各階段的可複製輸入
    requirements: string     # Requirements 階段輸入（完整可複製）
    design: string           # Design 階段輸入（完整可複製）
    tasks: string            # Tasks 階段輸入（完整可複製）
  # 限制：必須 Copy-Paste Ready，不得含 {placeholder} 佔位符
```

### Correctness Property 結構（教學素材）

```
CorrectnessProperty:
  name: string               # 屬性名稱（如「方向變更不得 180° 反向」）
  description: string        # 屬性的自然語言描述
  formalStatement: string    # 形式化陳述（對所有有效輸入恆成立的條件）
  coreTarget: string         # 受測的 Core 層類別/方法（如 InputValidator.IsValidDirectionChange）
  copyPasteTestCode: string  # 可直接複製貼上的 Unity EditMode 屬性測試程式碼（≥100 次迭代）
```

### Unity Pitfall Checklist 項目結構（教學素材）

```
UnityPitfallChecklistItem:
  category: enum             # "InputSystem" | "ScriptExecutionOrder" | "StateGuard" | "VisualParamHardcode" | "FSMGuard"
  pitfall: string            # 陷阱描述
  correctPractice: string    # 對應的正確作法
  checkable: boolean         # 是否為可勾選的查核條目
```

### Quality Gate 項目結構（教學素材）

```
QualityGateItem:
  metric: string             # 驗收指標（如「Play Mode Console 無紅色錯誤」）
  verificationStep: string   # 驗證步驟
  expectedResult: string     # 預期結果
  checkable: boolean         # 是否為可勾選的查核條目
```

### Layered Architecture 結構（教學素材）

```
LayeredArchitectureModel:
  layers: enum[]             # ["Core", "Components", "Rendering", "UI"]
  perLayer:                  # 各層命名空間與類別（以貪食蛇範例為準）
    - layer: "Core"
      namespace: "SnakeGame.Core"
      classes: ["GameState", "Direction", "GridConfig", "SnakeGrid", "CollisionChecker", "FoodPlacer", "InputValidator", "ScoreCalculator"]
    - layer: "Components"
      namespace: "SnakeGame.Components"
      classes: ["GameManager", "SnakeController", "InputController", "FoodSpawner", "ScoreManager", "CollisionDetector", "PauseHandler"]
    - layer: "Rendering"
      namespace: "SnakeGame.Rendering"
      classes: ["GridRenderer", "ColorConfig"]
    - layer: "UI"
      namespace: "SnakeGame.UI"
      classes: ["UIManager", "StartPanel", "PausePanel", "GameOverPanel"]
  dependencyRules: string[]  # 相依規則：UI/Rendering → Components → Core；Core 不得相依任何 MonoBehaviour 或 UnityEngine 執行期物件
```

## Error Handling

由於本工作坊平台為純靜態 Markdown 文件系統，不涉及運行時錯誤處理。但教材內容需涵蓋以下「使用者操作錯誤」的處理指引：

### 環境設定錯誤處理

| 錯誤類型 | 處理策略 | 對應模組 |
|----------|----------|----------|
| 軟體版本不符 | 提供版本確認指令與升級步驟 | 00-prerequisites |
| 安裝失敗 | 提供至少 3 個常見問題的故障排除 | 00-prerequisites |
| Port 衝突 | 提供替代 Port 設定方式 | 01-kiro-power-setup |
| MCP 連線失敗 | 提供連線診斷步驟與常見原因 | 01-kiro-power-setup |
| mcp.json 格式錯誤 | 提供正確格式範例與驗證方式 | 01-kiro-power-setup |

### 練習操作錯誤處理

| 錯誤類型 | 處理策略 | 對應模組 |
|----------|----------|----------|
| MCP 指令執行失敗 | 提供替代自然語言描述方式 | 06, 07, 08 |
| Unity Editor 無回應 | 提供 MCP Window 狀態確認步驟 | 06, 07, 08 |
| Build 編譯錯誤 | 示範 AI 輔助診斷流程 | 08-exercise-build |
| Asset 操作失敗 | 提供錯誤原因與修正方式 | 07-exercise-assets |
| 屬性測試失敗（counterexample） | 引導解讀失敗反例並定位 Core 層邏輯錯誤 | 10-testable-architecture |

### 故障排除指引設計原則

1. **每個可能失敗的步驟**都必須附帶故障排除區塊
2. 故障排除使用 `<details>` 摺疊區塊，避免干擾正常閱讀流程
3. 每個故障排除條目包含：問題描述、原因分析、解決步驟
4. 優先提供自助解決方案，其次提供求助管道
5. **所有修正步驟中的指令或設定內容必須以可直接複製的 code block 呈現**，不得僅以文字描述修正方式

## Testing Strategy

### 測試方法

本節需區分兩個層面：

**(A) 工作坊平台本身（靜態 Markdown 教材）**

由於工作坊平台為靜態 Markdown 教材，不涉及可執行程式碼邏輯，**Property-Based Testing 不適用於平台本身**。原因如下：

- 教材內容為靜態文件，無函式輸入/輸出行為
- 驗收條件主要關注內容存在性、結構完整性與導航正確性
- 無需測試資料轉換、解析或業務邏輯

**(B) 工作坊所教授的範例遊戲（Snake Core 層）**

工作坊新增模組 10 **教授**參與者對範例遊戲的 Core_Layer 撰寫並執行屬性測試。此處 PBT 是**教學內容**，而非平台自身的測試：

- 範例遊戲 Core_Layer（SnakeGame.Core）為純邏輯、無 MonoBehaviour 相依，適合屬性測試
- 教材提供可直接複製貼上的 Unity EditMode 屬性測試程式碼，對 Core_Layer 以大量隨機輸入（≥100 次迭代）驗證 Correctness_Property
- 教材所教授的範例屬性至少涵蓋：方向變更有效性（不得 180° 反向）、邊界碰撞偵測、自身碰撞偵測、分數箝制於上限（MaxScore 999999）、食物不得生成於蛇身且避免連續相同位置（對應需求 13）
- 教材並指引參與者如何解讀屬性測試失敗的反例（counterexample）以定位邏輯錯誤
- 工作坊平台對這些「教學素材」的驗證，仍屬靜態結構/內容驗證（見下），而非實際執行遊戲測試

### 適用的測試策略

#### 1. 結構驗證測試（Schema Validation）

驗證每個模組文件是否符合規定的結構格式：

- 每個模組頁面包含必要的元資料表格（預估時間、難度等級）
- 每個模組頁面包含導航區塊（上一模組、下一模組、返回主目錄）
- 每個模組頁面頂部包含返回主目錄連結
- 每個模組頁面包含遊戲 PM 時間軸階段標示
- 練習模組包含步驟編號、可複製的自然語言指令 code block、預期結果
- 練習模組的每個步驟包含可複製的驗證指令 code block
- 設定檔區塊包含完整的檔案內容（無佔位符）
- Kiro Spec 輸入區塊包含完整的自然語言描述（無佔位符）
- Reference Technical Spec 範本（02 模組）為完整可複製內容，且含技術約束、成功指標、反模式三要素
- 正確性屬性測試程式碼區塊（10 模組）為完整可執行的 EditMode 測試（無佔位符）
- Unity Pitfall Checklist 與 Quality Gate 為可勾選的清單條目（04 / 08 / 10 模組）

**Copy-Paste Ready 驗證規則：**
- 所有 code block 中不得包含 `{placeholder}` 格式的佔位符（結構模板中的佔位符除外）
- 練習步驟中標記為「複製以下指令」的 code block 必須包含完整可執行內容
- 設定檔 code block 必須為合法的 JSON/YAML 格式
- **新增素材的佔位符檢查**：Reference Technical Spec、正確性屬性測試程式碼、Unity Pitfall Checklist、Quality Gate 等可複製貼上素材的 code block 不得包含 `{placeholder}` 佔位符（結構驗證腳本 `validate-structure.js` 的 `validateNoPlaceholders` 已涵蓋 csharp 等語言 code block；新素材一併納入此檢查）

**工具建議：** 自訂 Node.js 腳本搭配 Markdown AST 解析（如 remark）

#### 2. 連結完整性測試（Link Validation）

驗證所有 Markdown 內部連結指向有效的文件或錨點：

- 模組間導航連結有效
- 主目錄索引連結有效
- 圖片與資源連結有效

**工具建議：** markdown-link-check 或自訂腳本

#### 3. 內容完整性檢查（Content Checklist）

以人工審閱搭配自動化輔助，確認：

- 每個需求的驗收條件在教材中有對應內容
- 故障排除區塊涵蓋指定的最少問題數量
- 練習步驟數量符合需求規定的最低數量
- 進階學習資源列表包含指定數量的項目

**工具建議：** 自訂檢查腳本，計算各模組的步驟數、故障排除條目數等

#### 4. Mermaid 圖表語法驗證

確認所有 Mermaid 圖表語法正確可渲染：

**工具建議：** mermaid-cli（mmdc）進行語法驗證

### 測試執行方式

```bash
# 結構驗證
node scripts/validate-structure.js

# 連結檢查
npx markdown-link-check docs/*.md

# Mermaid 語法驗證
npx mmdc -i docs/*.md --validate
```

### 需求追溯矩陣

| 需求 | 對應模組文件 | 驗證方式 |
|------|-------------|----------|
| 需求 1 | 00-prerequisites.md | 結構驗證 + 內容檢查 |
| 需求 2 | 01-kiro-power-setup.md | 結構驗證 + 連結檢查 |
| 需求 3 | 02-game-pm-scenario.md（含 Reference Technical Spec）；引用於 03/04/05 | 內容檢查 + 佔位符檢查 |
| 需求 4 | 03-spec-requirements.md | 結構驗證 + 內容檢查 |
| 需求 5 | 04-spec-design.md（採用 Layered Architecture；引用 Unity Pitfall Checklist） | 結構驗證 + 內容檢查 |
| 需求 6 | 05-spec-tasks.md | 結構驗證 + 內容檢查 |
| 需求 7 | 06-exercise-scene.md | 結構驗證 + 內容檢查 |
| 需求 8 | 07-exercise-assets.md | 結構驗證 + 內容檢查 |
| 需求 9 | 08-exercise-build.md（含 Quality Gate；引用 Unity Pitfall Checklist） | 結構驗證 + 內容檢查 |
| 需求 10 | 09-review.md | 結構驗證 + 內容檢查 |
| 需求 11 | 所有模組文件 | 結構驗證 + 連結檢查 |
| 需求 12（分層架構） | 10-testable-architecture.md；04-spec-design.md | 結構驗證 + 內容檢查 |
| 需求 13（正確性屬性 + PBT） | 10-testable-architecture.md | 內容檢查 + 佔位符檢查（屬性測試程式碼） |
| 需求 14（Unity 陷阱檢查清單） | 04-spec-design.md（設計時查核）；08-exercise-build.md（驗收前查核） | 內容檢查 + 清單條目檢查 |
| 需求 15（參考技術規格與複製貼上輸入） | 02-game-pm-scenario.md；引用於 03/04/05 | 內容檢查 + 佔位符檢查 |
| 需求 16（Quality Gate / 完成定義） | 08-exercise-build.md | 內容檢查 + 清單條目檢查 |
| 需求 17（後設技能） | 03-spec-requirements.md；09-review.md | 內容檢查 |
