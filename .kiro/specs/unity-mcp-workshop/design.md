# Design Document

## Overview

本設計文件描述「Unity MCP Workshop」工作坊教學平台的技術架構與實作方案。該平台以 Markdown 文件為核心，存放於 Git 倉庫中，引導參與者（遊戲 PM 角色）從環境設定、Kiro Power 安裝、Unity MCP 連線，到使用 Kiro Spec 驅動開發流程完成遊戲規劃與實作。

### 設計目標

- 以 Markdown 為唯一教材格式，確保版本控制與協作便利性
- 模組化教材結構，支援獨立閱讀與循序漸進的學習路徑
- 提供清晰的導航系統，使參與者能快速定位所需內容
- 以遊戲 PM 時間軸作為敘事主線，串聯所有模組
- **Copy-Paste Ready（複製貼上即用）**：所有練習內容皆可直接複製貼上執行，參與者無需自行構思輸入內容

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

### 設計決策

| 決策 | 選擇 | 理由 |
|------|------|------|
| 教材格式 | Markdown | 版本控制友善、跨平台、易於維護 |
| 存放方式 | Git 倉庫 | 支援協作、變更追蹤、分支管理 |
| 圖表工具 | Mermaid | 可嵌入 Markdown、無需外部工具 |
| 導航模式 | 頁內連結 + 模組間連結 | 簡單直覺、無需額外框架 |
| 難度標示 | Emoji + 文字標籤 | 視覺辨識度高、不依賴外部樣式 |
| 內容呈現 | Copy-Paste Ready | 所有操作內容可直接複製貼上，降低認知負擔 |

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
    end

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

## Data Models

### 模組元資料結構

每個模組頁面頂部的元資料以 Markdown 表格呈現：

```
ModuleMetadata:
  id: string              # 模組編號（00-09）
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

### 故障排除指引設計原則

1. **每個可能失敗的步驟**都必須附帶故障排除區塊
2. 故障排除使用 `<details>` 摺疊區塊，避免干擾正常閱讀流程
3. 每個故障排除條目包含：問題描述、原因分析、解決步驟
4. 優先提供自助解決方案，其次提供求助管道
5. **所有修正步驟中的指令或設定內容必須以可直接複製的 code block 呈現**，不得僅以文字描述修正方式

## Testing Strategy

### 測試方法

由於本功能為靜態 Markdown 教材平台，不涉及可執行程式碼邏輯，**Property-Based Testing 不適用於此功能**。原因如下：

- 教材內容為靜態文件，無函式輸入/輸出行為
- 驗收條件主要關注內容存在性、結構完整性與導航正確性
- 無需測試資料轉換、解析或業務邏輯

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

**Copy-Paste Ready 驗證規則：**
- 所有 code block 中不得包含 `{placeholder}` 格式的佔位符（結構模板中的佔位符除外）
- 練習步驟中標記為「複製以下指令」的 code block 必須包含完整可執行內容
- 設定檔 code block 必須為合法的 JSON/YAML 格式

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
| 需求 3 | 02-game-pm-scenario.md | 內容檢查 |
| 需求 4 | 03-spec-requirements.md | 結構驗證 + 內容檢查 |
| 需求 5 | 04-spec-design.md | 結構驗證 + 內容檢查 |
| 需求 6 | 05-spec-tasks.md | 結構驗證 + 內容檢查 |
| 需求 7 | 06-exercise-scene.md | 結構驗證 + 內容檢查 |
| 需求 8 | 07-exercise-assets.md | 結構驗證 + 內容檢查 |
| 需求 9 | 08-exercise-build.md | 結構驗證 + 內容檢查 |
| 需求 10 | 09-review.md | 結構驗證 + 內容檢查 |
| 需求 11 | 所有模組文件 | 結構驗證 + 連結檢查 |
