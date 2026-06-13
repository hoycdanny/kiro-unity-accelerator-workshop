# Implementation Plan: Unity MCP Workshop

## Overview

本實作計畫將工作坊教材平台的設計轉化為可執行的開發任務。以 Markdown 文件為核心，依序建立主目錄、各模組教材頁面、以及結構驗證腳本。所有教材遵循 Copy-Paste Ready 原則，確保參與者可直接複製貼上操作。

## Tasks

- [x] 1. 建立專案結構與主目錄頁面
  - [x] 1.1 建立 docs/ 目錄結構與 README.md 主目錄頁面
    - 建立 `docs/` 資料夾
    - 建立 `README.md` 作為工作坊入口頁面
    - 包含工作坊標題、簡介、學習路徑圖（Mermaid 流程圖呈現模組相依關係）
    - 包含模組列表表格（模組編號、標題、簡介、預估時間、難度等級）
    - 所有模組連結指向 `docs/` 下對應的 Markdown 文件
    - _Requirements: 11.1, 11.2_

- [x] 2. 建立環境前置準備模組
  - [x] 2.1 建立 docs/00-prerequisites.md
    - 包含模組元資料表格（預估時間、難度等級、前置模組）
    - 包含遊戲 PM 時間軸階段標示
    - 提供前置準備檢查清單：Unity Editor（LTS 版本號）、Kiro IDE（最低版本號）、Node.js 18+
    - 每項軟體提供下載連結與編號步驟安裝流程
    - 標示安裝順序與軟體間相依關係
    - 提供 Windows 與 macOS 安裝差異說明
    - 每項軟體提供可直接複製執行的版本驗證指令（code block）
    - 提供至少 3 個常見問題的故障排除區塊（使用 `<details>` 摺疊）
    - 包含自我檢核清單與導航區塊
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 11.3, 11.4, 11.5, 11.6_

- [x] 3. 建立 Kiro Power 安裝與 MCP 連線模組
  - [x] 3.1 建立 docs/01-kiro-power-setup.md
    - 包含模組元資料表格與遊戲 PM 時間軸階段標示
    - 提供 Kiro Power（kiro-unity-accelerator）安裝逐步教學：開啟 Powers 面板 → 點擊新增 → 選擇 Custom Power
    - 提供 Unity Editor 中透過 Package Manager 安裝 unity-mcp 套件教學，包含 Git URL
    - 提供完整可複製的 mcp.json 設定檔內容（HTTP 模式與 stdio 模式）
    - 提供連線測試指令（可複製的自然語言指令 code block）
    - 提供 Auto-Guidance Hook 安裝教學與完整可複製的 Hook 檔案內容
    - 提供通訊架構圖（Mermaid：Developer → AI Layer → MCP Protocol → Unity Editor）
    - 提供故障排除區塊：Port 8080 被佔用、Unity Editor 未開啟 MCP Window、mcp.json 格式錯誤
    - 包含自我檢核清單與導航區塊
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 11.3, 11.4, 11.5, 11.6_

- [x] 4. 建立情境導入模組
  - [x] 4.1 建立 docs/02-game-pm-scenario.md
    - 包含模組元資料表格與遊戲 PM 時間軸階段標示
    - 提供具體遊戲企劃情境（2D 貪食蛇遊戲）：遊戲類型、目標玩家族群、核心玩法概述
    - 說明遊戲 PM 職責與各職責對應 Kiro Spec 工作流階段的關係
    - 提供完整可複製的 Game Design Brief 範本（包含遊戲概念、目標受眾、核心機制、主要功能列表、成功指標）
    - 示範如何將企劃概要轉化為可執行開發計畫（功能拆解、優先順序、對應 Requirements 階段）
    - 提供自我檢核清單供驗證企劃概要完整性
    - 包含導航區塊
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 11.3, 11.4, 11.5, 11.6_

- [x] 5. Checkpoint - 確認基礎模組完成
  - 確認模組 00-02 結構完整、導航連結正確，ask the user if questions arise.

- [x] 6. 建立 Kiro Spec 三階段工作流模組
  - [x] 6.1 建立 docs/03-spec-requirements.md（需求定義模組）
    - 包含模組元資料表格與遊戲 PM 時間軸階段標示
    - 說明 Kiro Spec 三階段工作流（Requirements → Design → Tasks）並以圖示呈現
    - 引導建立新 Spec 並選擇「Start with Requirements」工作流的操作步驟
    - 說明 EARS 模式語法規則與範例
    - 提供完整可複製的自然語言描述（Kiro Spec 輸入），用於觸發 Requirements 生成
    - 示範將遊戲功能（角色移動、關卡設計、UI 系統）拆解為獨立需求項目
    - 提供需求審閱檢核清單
    - 包含自我檢核清單與導航區塊
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 11.3, 11.4, 11.5, 11.6_

  - [x] 6.2 建立 docs/04-spec-design.md（技術設計模組）
    - 包含模組元資料表格與遊戲 PM 時間軸階段標示
    - 引導從需求文件進入 Design 階段的操作步驟
    - 提供完整可複製的自然語言描述，用於觸發 Design 生成
    - 示範設計文件內容：架構決策、資料流、介面設計
    - 示範 Unity 專案的場景結構、腳本架構、資源組織定義
    - 引導使用需求追溯矩陣審閱設計文件
    - 說明如何以自然語言修改設計文件
    - 包含自我檢核清單與導航區塊
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 11.3, 11.4, 11.5, 11.6_

  - [x] 6.3 建立 docs/05-spec-tasks.md（任務建立模組）
    - 包含模組元資料表格與遊戲 PM 時間軸階段標示
    - 說明 Tasks 階段在三階段工作流中的定位與輸入條件
    - 引導從設計文件進入 Tasks 階段的操作步驟
    - 提供完整可複製的自然語言描述，用於觸發 Tasks 生成
    - 示範任務清單對應 Unity 開發工作（建立場景、撰寫腳本、設定資源）
    - 引導判斷任務執行順序（視覺化相依關係）
    - 引導審閱與調整任務清單（新增、刪除、修改）
    - 包含自我檢核清單與導航區塊
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 11.3, 11.4, 11.5, 11.6_

- [x] 7. 建立實作練習模組 — 場景建構
  - [x] 7.1 建立 docs/06-exercise-scene.md
    - 包含模組元資料表格與遊戲 PM 時間軸階段標示
    - 引導選取 Tasks 清單中的場景建構任務，說明順序與前置相依
    - 包含至少 3 個依序執行的建構步驟：地形建立、角色放置、障礙物配置
    - 每個步驟提供完整可複製的自然語言指令（code block）
    - 每個步驟提供預期結果驗證方式（GameObject 名稱、Transform 數值、Component 配置）
    - 提供 MCP 操作失敗的故障排除指引（常見失敗原因與替代自然語言描述）
    - 包含自我檢核清單與導航區塊
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 11.3, 11.4, 11.5, 11.6_

- [x] 8. 建立實作練習模組 — 資源管理
  - [x] 8.1 建立 docs/07-exercise-assets.md
    - 包含模組元資料表格與遊戲 PM 時間軸階段標示
    - 提供 Asset 操作練習情境：匯入、組織、搜尋（圖片、音效、腳本、Prefab）
    - 包含至少 3 個由淺入深的練習任務：單一 Asset 操作 → 批次組織 → 相依性分析
    - 每個練習提供完整可複製的自然語言指令（code block）
    - 示範 AI 進行 Asset 相依性分析的操作與結果呈現
    - 每個練習提供預期結果描述供自行驗證
    - 提供 Asset 操作失敗的故障排除指引
    - 包含自我檢核清單與導航區塊
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 11.3, 11.4, 11.5, 11.6_

- [x] 9. 建立實作練習模組 — Build 與品質檢查
  - [x] 9.1 建立 docs/08-exercise-build.md
    - 包含模組元資料表格與遊戲 PM 時間軸階段標示
    - 提供至少 1 個使用自然語言觸發 Unity Build 的練習情境
    - 每個練習提供完整可複製的自然語言指令（code block）
    - 示範指定目標平台（Windows/macOS/WebGL）的 Build 參數設定
    - 示範程式碼品質分析（未使用變數偵測、命名規範檢查）
    - 示範效能瓶頸檢查（Draw Call 分析、記憶體使用量）
    - 示範 AI 輔助診斷與修復至少 1 種常見 Build 錯誤
    - 提供預期建置結果描述供驗證
    - 包含自我檢核清單與導航區塊
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 11.3, 11.4, 11.5, 11.6_

- [x] 10. Checkpoint - 確認練習模組完成
  - 確認模組 03-08 結構完整、Copy-Paste Ready 原則遵循、導航連結正確，ask the user if questions arise.

- [x] 11. 建立成果整合與回顧模組
  - [x] 11.1 建立 docs/09-review.md
    - 包含模組元資料表格與遊戲 PM 時間軸階段標示
    - 提供工作坊整體學習路徑圖（Mermaid 圖表呈現模組相依關係與建議完成順序）
    - 提供成果自我檢核清單（涵蓋每個模組對應的核心技能項目）
    - 提供完成進度追蹤說明（標示已完成與未完成模組）
    - 提供後續進階學習資源列表：Kiro Power 40+ 工具模組與 14 個領域知識導引檔案（每項含名稱、用途、學習情境）
    - 提供至少 3 條延伸學習路徑（目標說明、所需額外技能、推薦學習資源）
    - 包含導航區塊
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5, 11.3, 11.4, 11.5, 11.6_

- [x] 12. 建立結構驗證與連結檢查腳本
  - [x] 12.1 建立 scripts/validate-structure.js
    - 使用 Node.js 搭配 Markdown AST 解析（remark）
    - 驗證每個模組文件包含必要元資料表格（預估時間、難度等級）
    - 驗證每個模組包含導航區塊（上一模組、下一模組、返回主目錄）
    - 驗證每個模組頂部包含返回主目錄連結
    - 驗證每個模組包含遊戲 PM 時間軸階段標示
    - 驗證練習模組包含步驟編號、可複製的自然語言指令 code block、預期結果
    - 驗證 code block 中不包含 `{placeholder}` 格式佔位符
    - 驗證設定檔 code block 為合法 JSON 格式
    - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5, 11.6_

  - [x] 12.2 建立 package.json 與安裝驗證相依套件
    - 建立 `package.json` 包含專案名稱與驗證腳本指令
    - 加入 `remark`、`remark-parse`、`unified` 等 Markdown 解析相依套件
    - 加入 `markdown-link-check` 用於連結完整性驗證
    - 設定 `npm run validate` 與 `npm run check-links` 腳本指令
    - _Requirements: 11.1_

- [x] 13. 更新 README.md 主目錄連結與最終整合
  - [x] 13.1 確認所有模組間導航連結正確並更新 README.md
    - 確認 README.md 中所有模組連結指向正確的 docs/ 文件
    - 確認每個模組的上一模組/下一模組連結正確
    - 確認所有返回主目錄連結指向 `../README.md`
    - 執行 `markdown-link-check` 驗證所有連結有效
    - _Requirements: 11.2, 11.3, 11.6_

- [x] 14. Final checkpoint - 確認所有教材完成
  - Ensure all tests pass, ask the user if questions arise.

- [x] 15. 建立可測試架構與正確性驗證模組（新模組 10）
  - [x] 15.1 建立 docs/10-testable-architecture.md 基本結構與分層原則
    - 包含模組元資料表格（預估時間、難度等級、前置模組）
    - 包含遊戲 PM 時間軸階段標示與頂部返回主目錄連結
    - 包含學習目標、自我檢核清單與導航區塊（上一模組、下一模組、返回主目錄）
    - 說明 Layered Architecture 分層原則與相依方向（UI/Rendering → Components → Core）
    - 規定 Core 層不得相依任何 MonoBehaviour 或 UnityEngine 執行期物件
    - 以 Mermaid 圖呈現四層相依方向
    - _Requirements: 12.1, 12.2, 12.4, 11.3, 11.4, 11.5, 11.6_

  - [x] 15.2 撰寫貪食蛇四層命名空間劃分與分層判斷準則
    - 以貪食蛇範例示範 SnakeGame.Core / SnakeGame.Components / SnakeGame.Rendering / SnakeGame.UI 四層命名空間與各層類別清單
    - 提供各層職責表格（命名空間、主要類別、職責、可測試性）
    - 提供將遊戲功能歸入正確分層的判斷準則與可勾選檢核清單
    - _Requirements: 12.3, 12.5_

  - [x] 15.3 定義 Core 層至少 5 個正確性屬性（Correctness Property）
    - 為 Core 層定義至少 5 個 Correctness Property，每個含描述、形式化陳述與 Core 層受測目標
    - 屬性 1：方向變更不得 180° 反向（InputValidator）
    - 屬性 2：邊界碰撞偵測（CollisionChecker）
    - 屬性 3：自身碰撞偵測（CollisionChecker）
    - 屬性 4：分數箝制於上限 999999（ScoreCalculator）
    - 屬性 5：食物不生成於蛇身且避免連續相同位置（FoodPlacer）
    - _Requirements: 13.1, 13.2_

  - [x]* 15.4 撰寫各正確性屬性可複製的 Unity EditMode 屬性測試程式碼
    - 為每個屬性提供可直接複製貼上的 C# EditMode 屬性測試程式碼（≥100 次隨機輸入迭代、無佔位符）
    - **Property 1：方向變更不得 180° 反向** — Validates: Requirements 13.2
    - **Property 2：邊界碰撞偵測** — Validates: Requirements 13.2
    - **Property 3：自身碰撞偵測** — Validates: Requirements 13.2
    - **Property 4：分數箝制於上限 999999** — Validates: Requirements 13.2
    - **Property 5：食物不生成於蛇身且避免連續相同位置** — Validates: Requirements 13.2
    - _Requirements: 13.3, 13.4_

  - [x] 15.5 撰寫屬性測試失敗反例（counterexample）解讀指引
    - 引導 Participant 解讀屬性測試失敗反例並據以定位 Core 層邏輯錯誤
    - 提供反例解讀步驟與對應 Core 層類別/方法的除錯指引
    - _Requirements: 13.5_

- [x] 16. 內嵌 Reference Technical Spec 至情境導入模組
  - [x] 16.1 更新 docs/02-game-pm-scenario.md 內嵌 Reference Technical Spec 黃金標準範本
    - 內嵌完整技術約束、可量測成功指標、反模式清單與提示技巧
    - 提供完整可複製貼上的範本全文（無 `{placeholder}` 佔位符）
    - 拆解並提供 Requirements / Design / Tasks 各階段的可複製貼上輸入（per-phase inputs）
    - _Requirements: 3.6, 15.1, 15.2, 15.3, 15.4, 15.5_

  - [x] 16.2 於 docs/03、04、05 引用 Reference Technical Spec 各階段輸入
    - 在 03/04/05 模組以可複製貼上形式引用 02 模組的 Reference Technical Spec 對應階段輸入
    - 確保引用連結指向 02 模組且內容一致
    - _Requirements: 15.4_

- [x] 17. 於設計模組採用分層架構並內嵌 Unity 陷阱檢查清單
  - [x] 17.1 更新 docs/04-spec-design.md 示範設計階段採用 Layered Architecture
    - 示範在設計文件中將遊戲邏輯切分為 Core / Components / Rendering / UI 四層
    - 連結至模組 10 作為分層架構深化參考
    - _Requirements: 5.4_

  - [x] 17.2 於 docs/04-spec-design.md 內嵌 Unity Pitfall Checklist 作為設計時查核
    - 內嵌可勾選的 Unity 常見陷阱檢查清單（陷阱、正確作法、查核欄）
    - 涵蓋：限定 Input System、SubscribeToGameManager 模式、輸入觸發狀態轉換的狀態守衛
    - 涵蓋：關鍵視覺參數硬編碼 + ColorConfig.CreateDefault() 後備、FSM _isTransitioning + IsRestarting
    - _Requirements: 14.1, 14.2, 14.3, 14.4, 14.5, 14.6_

- [x] 18. 於 Build 模組內嵌 Quality Gate 與引用陷阱清單
  - [x] 18.1 更新 docs/08-exercise-build.md 內嵌 Quality Gate（完成定義）檢核清單
    - 內嵌可勾選的 Quality Gate 驗收指標（驗收指標、驗證步驟、預期結果、查核欄）
    - 涵蓋：Console 無紅色錯誤、無 Invalid state transition 警告、完整遊玩流程可運作
    - 涵蓋：亮黃色邊框可見、方向輸入於 200ms 內反應、可成功 Build 至 Windows/macOS standalone
    - _Requirements: 9.5, 16.1, 16.2, 16.3, 16.4, 16.5, 16.6, 16.7, 16.8_

  - [x] 18.2 於 docs/08-exercise-build.md 引用 Unity Pitfall Checklist 作為建置前查核
    - 在建置與品質檢查流程中引用模組 04 的 Unity Pitfall Checklist 作為驗收前查核
    - _Requirements: 14.1_

- [x] 19. 教授後設技能（Meta-skill）
  - [x] 19.1 更新 docs/03-spec-requirements.md 教授約束優先 / 成功指標優先 / 反模式感知撰寫
    - 說明模糊輸入如何導致 AI 低品質產出，並提供模糊輸入 vs Reference Technical Spec 的前後對照
    - 提供撰寫高品質規格與提示的三要素（約束、成功指標、反模式）可重用準則與檢核清單
    - _Requirements: 17.1, 17.2, 17.3, 17.4_

  - [x] 19.2 更新 docs/09-review.md 加入後設技能回顧與可重用檢核清單
    - 於回顧模組整理 Meta-skill 三要素並提供可遷移至未來專案的可重用檢核清單
    - _Requirements: 17.1, 17.3, 17.4_

- [x] 20. 更新驗證腳本與主目錄
  - [x] 20.1 更新 scripts/validate-structure.js 擴充佔位符與模組結構驗證
    - 擴充 `validateNoPlaceholders` 以驗證 Reference Technical Spec 與 csharp 正確性屬性測試 code block 不含 `{placeholder}` 佔位符
    - 驗證模組 10（10-testable-architecture.md）遵循標準模組結構（元資料表格、時間軸標示、導航區塊、返回主目錄連結）
    - _Requirements: 11.1, 11.2, 12.3, 13.4, 15.5_

  - [x] 20.2 更新 README.md 學習路徑圖與模組列表加入模組 10
    - 於學習路徑圖（Mermaid）加入模組 10 節點與相依關係
    - 於模組列表表格新增模組 10（標題、簡介、預估時間、難度等級、連結）
    - _Requirements: 11.1, 11.2_

- [x] 21. Final checkpoint - 重新執行驗證
  - 重新執行 `node scripts/validate-structure.js` 與 `markdown-link-check` 確認新內容通過結構與連結驗證，ask the user if questions arise.

## Notes

- 本工作坊為純靜態 Markdown 教材平台，不涉及後端服務或資料庫
- 所有教材遵循 Copy-Paste Ready 原則：練習指令、設定檔、驗證指令皆可直接複製貼上
- Property-Based Testing 不適用於此功能（靜態文件無函式輸入/輸出行為）
- 每個模組須遵循統一的頁面結構模板（元資料表格、時間軸標示、學習目標、內容主體、檢核清單、導航）
- Checkpoints 確保增量驗證，避免後期大量修正
- 驗證腳本使用 Node.js + remark 進行 Markdown AST 解析
- 任務 1–14 為既有已完成工作（保持 `[x]`）；任務 15–21 為新增的品質強化內容（保持 `[ ]`）
- 模組 10 的正確性屬性測試程式碼（任務 15.4）為教學素材（可複製貼上的 C# EditMode 測試），標記為選用，可於 MVP 中略過
- 新增可複製貼上素材（Reference Technical Spec、csharp 屬性測試）一律納入 `validate-structure.js` 的佔位符檢查

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "12.2"] },
    { "id": 1, "tasks": ["2.1", "3.1", "4.1"] },
    { "id": 2, "tasks": ["6.1", "6.2", "6.3"] },
    { "id": 3, "tasks": ["7.1", "8.1", "9.1"] },
    { "id": 4, "tasks": ["11.1", "12.1"] },
    { "id": 5, "tasks": ["13.1"] },
    { "id": 6, "tasks": ["15.1", "16.1", "18.1", "20.1", "20.2"] },
    { "id": 7, "tasks": ["15.2", "17.1", "18.2", "19.2"] },
    { "id": 8, "tasks": ["15.3", "17.2", "19.1"] },
    { "id": 9, "tasks": ["15.4", "16.2"] },
    { "id": 10, "tasks": ["15.5"] }
  ]
}
```
