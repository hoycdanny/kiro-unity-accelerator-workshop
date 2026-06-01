# 實作練習 — 使用 AI 管理遊戲資源

[← 返回主目錄](../README.md)

> 📍 遊戲 PM 時間軸：**開發實作**

| 預估時間 | 難度等級 | 前置模組 |
|----------|----------|----------|
| 30 分鐘 | 🟡 中級 | [06 - 實作練習 — 場景建構](06-exercise-scene.md) |

## 學習目標

- 學會使用自然語言匯入不同類型的 Asset（圖片、音效、腳本、Prefab）
- 掌握以自然語言組織 Asset 資料夾結構與批次管理技巧
- 理解 AI 輔助的 Asset 相依性分析流程與結果判讀
- 學會透過自然語言搜尋與定位專案中的特定資源
- 體驗從單一操作到批次管理再到相依性分析的漸進式資源管理工作流

---

## 練習情境說明

在本模組中，你將以遊戲 PM 的身份，使用自然語言透過 Kiro Power 管理 2D 貪食蛇遊戲的各類資源。練習涵蓋以下 Asset 類型：

| Asset 類型 | 範例 | 用途 |
|------------|------|------|
| 圖片（Sprite） | 蛇頭、蛇身、食物、背景格線 | 遊戲視覺呈現 |
| 音效（Audio） | 吃食物音效、遊戲結束音效、背景音樂 | 遊戲聽覺回饋 |
| 腳本（Script） | SnakeController.cs、FoodSpawner.cs | 遊戲邏輯實作 |
| Prefab | SnakeHead.prefab、Food.prefab | 可重複使用的遊戲物件模板 |

---

## 練習 1：單一 Asset 匯入與搜尋（初級）

### 步驟 1：匯入圖片資源

**目標：** 使用自然語言將蛇的 Sprite 圖片匯入專案並放置到正確的資料夾。

**操作指引：**
1. 確認 Unity Editor 已開啟且 MCP 連線正常
2. 在 Kiro IDE 聊天面板中輸入自然語言指令

**複製以下指令貼入 Kiro IDE：**

```
請在 Unity 專案中建立資料夾 Assets/Sprites，然後建立一個 16x16 像素的綠色方形 Sprite 作為蛇頭的圖片資源，命名為 SnakeHead，儲存到 Assets/Sprites 資料夾中。設定 Pixels Per Unit 為 16。
```

**預期結果：**
- Unity Editor 的 Project 視窗中出現 `Assets/Sprites` 資料夾
- 資料夾內包含名為 `SnakeHead` 的 Sprite 資源
- 該 Sprite 的 Import Settings 中 Pixels Per Unit 設定為 16

---

### 步驟 2：匯入音效資源

**目標：** 使用自然語言匯入遊戲音效並設定適當的匯入參數。

**複製以下指令貼入 Kiro IDE：**

```
請在 Unity 專案中建立資料夾 Assets/Audio，然後搜尋專案中是否已有任何音效檔案。如果沒有，請建立一個 AudioClip 的佔位資源命名為 EatFood_SFX 放在 Assets/Audio 資料夾中，並說明後續如何替換為實際音效檔案。
```

**預期結果：**
- Unity Editor 的 Project 視窗中出現 `Assets/Audio` 資料夾
- 資料夾內包含音效相關資源或佔位說明
- Kiro 回覆中包含後續替換音效的操作說明

---

### 步驟 3：搜尋專案中的特定 Asset

**目標：** 使用自然語言搜尋專案中已存在的資源。

**複製以下指令貼入 Kiro IDE：**

```
請搜尋目前 Unity 專案中所有的 Sprite 類型資源，列出它們的名稱、所在資料夾路徑、以及圖片尺寸。如果專案中還沒有任何 Sprite，請告訴我目前專案的 Assets 資料夾結構。
```

**預期結果：**
- Kiro 回覆中列出專案內所有 Sprite 資源的清單
- 每個資源包含名稱、路徑與基本屬性資訊
- 若無 Sprite 資源，則顯示目前的資料夾結構概覽

---

### 步驟 4：搜尋腳本資源

**目標：** 使用自然語言搜尋專案中的 C# 腳本檔案。

**複製以下指令貼入 Kiro IDE：**

```
請搜尋目前 Unity 專案中所有的 C# 腳本檔案，列出每個腳本的檔案名稱、所在路徑、以及腳本中定義的主要類別名稱。按照資料夾分組顯示結果。
```

**預期結果：**
- Kiro 回覆中列出所有 `.cs` 腳本檔案
- 結果按資料夾分組呈現
- 每個腳本顯示檔名、路徑與主要類別名稱

<details>
<summary>🔧 故障排除：Asset 匯入與搜尋</summary>

| 問題 | 原因 | 解決方案 |
|------|------|----------|
| 「找不到 Assets 資料夾」 | MCP 連線中斷或 Unity 專案未開啟 | 確認 Unity Editor 已開啟專案，並在 MCP Window 中確認連線狀態為 Connected |
| 「無法建立資料夾」 | Unity Editor 正在編譯或有未儲存的變更 | 等待 Unity Editor 右下角的編譯進度條完成，然後重新嘗試 |
| 「搜尋結果為空」 | 專案中確實沒有該類型的資源 | 這是正常情況，先執行匯入步驟再進行搜尋 |
| 「Pixels Per Unit 設定未生效」 | Asset 匯入設定需要手動 Apply | 在 Unity Editor 中選取該 Asset，確認 Inspector 中的設定，點擊 Apply 按鈕 |

</details>

---

### 步驟 5：使用自然語言生成 Sprite 資源

**目標：** 使用自然語言透過 Kiro Power + MCP 直接生成遊戲所需的 Sprite 圖片資源，無需外部繪圖工具。

**複製以下指令貼入 Kiro IDE：**

```
請為 2D 貪食蛇遊戲生成一個 32x32 像素的食物 Sprite，使用紅色圓形設計，帶有簡單的高光效果。儲存到 Assets/Sprites/Food 資料夾，命名為 FoodApple，設定 Pixels Per Unit 為 32。
```

**預期結果：**
- `Assets/Sprites/Food` 資料夾中出現名為 `FoodApple` 的 Sprite 資源
- Sprite 為 32x32 像素的紅色圓形圖案，帶有高光效果
- Import Settings 中 Pixels Per Unit 設定為 32
- Sprite 可直接拖曳到場景中的 SpriteRenderer 使用

---

### 步驟 6：使用自然語言生成 Texture 與 Material

**目標：** 使用自然語言透過 Kiro Power + MCP 生成自訂紋理並建立對應的 Material，直接指定到場景物件。

**複製以下指令貼入 Kiro IDE：**

```
請生成一個深綠色格線紋理作為遊戲場地的背景 Material。紋理大小為 256x256，格線間距為 16 像素，格線顏色為淺綠色 (RGB: 40, 80, 40)，背景色為深綠色 (RGB: 20, 60, 20)。建立對應的 Material 並指定到 Grid/GridBackground 物件的 SpriteRenderer。
```

**預期結果：**
- `Assets/Materials` 或 `Assets/Textures` 資料夾中出現生成的格線紋理
- 紋理為 256x256 像素，呈現深綠色底色搭配淺綠色格線的效果
- 建立對應的 Material 並自動指定到 `Grid/GridBackground` 物件的 SpriteRenderer
- 在 Scene 視圖中可以看到遊戲場地背景呈現格線效果

---

## 練習 2：批次 Asset 組織與資料夾結構管理（中級）

### 步驟 1：建立完整的資料夾結構

**目標：** 使用自然語言一次建立 2D 貪食蛇遊戲所需的完整 Asset 資料夾結構。

**複製以下指令貼入 Kiro IDE：**

```
請為 2D 貪食蛇遊戲建立以下完整的 Asset 資料夾結構：

- Assets/Sprites/Snake（放蛇頭、蛇身的圖片）
- Assets/Sprites/Food（放食物的圖片）
- Assets/Sprites/UI（放 UI 相關圖片）
- Assets/Audio/SFX（放音效）
- Assets/Audio/BGM（放背景音樂）
- Assets/Scripts/Core（放核心遊戲邏輯腳本）
- Assets/Scripts/UI（放 UI 相關腳本）
- Assets/Scripts/Managers（放管理器腳本）
- Assets/Prefabs/Characters（放角色 Prefab）
- Assets/Prefabs/Items（放道具 Prefab）
- Assets/Prefabs/UI（放 UI Prefab）
- Assets/Scenes（放場景檔案）

建立完成後請列出完整的資料夾樹狀結構確認。
```

**預期結果：**
- Unity Editor 的 Project 視窗中出現完整的資料夾階層結構
- Kiro 回覆中顯示樹狀結構確認所有資料夾已建立
- 資料夾結構符合 Unity 專案的最佳實踐命名慣例

---

### 步驟 2：批次移動與重新命名 Asset

**目標：** 使用自然語言將散落在不同位置的資源批次移動到正確的資料夾，並統一命名規則。

**複製以下指令貼入 Kiro IDE：**

```
請檢查 Assets 根目錄下是否有任何資源檔案（不在子資料夾中的檔案）。如果有，請將它們依照以下規則移動到對應的資料夾：

- .png 或 .sprite 檔案 → 移動到 Assets/Sprites 對應的子資料夾
- .wav 或 .mp3 檔案 → 移動到 Assets/Audio/SFX
- .cs 腳本檔案 → 移動到 Assets/Scripts/Core
- .prefab 檔案 → 移動到 Assets/Prefabs 對應的子資料夾

移動時請確保所有資源的命名符合 PascalCase 規則（例如：snake_head 改為 SnakeHead）。完成後列出所有被移動的檔案及其新位置。
```

**預期結果：**
- 所有散落在根目錄的資源已移動到對應的子資料夾
- 資源命名已統一為 PascalCase 格式
- Kiro 回覆中列出每個被移動檔案的原始位置與新位置
- 若根目錄無散落檔案，Kiro 會回報目前結構已整理完畢

---

### 步驟 3：批次建立遊戲所需的 Prefab

**目標：** 使用自然語言批次建立 2D 貪食蛇遊戲所需的多個 Prefab。

**複製以下指令貼入 Kiro IDE：**

```
請為 2D 貪食蛇遊戲批次建立以下 Prefab：

1. SnakeHead Prefab（存放到 Assets/Prefabs/Characters）：
   - 加入 SpriteRenderer 元件
   - 加入 BoxCollider2D 元件
   - 設定 Tag 為 "Player"

2. SnakeBody Prefab（存放到 Assets/Prefabs/Characters）：
   - 加入 SpriteRenderer 元件
   - 加入 BoxCollider2D 元件
   - 設定 Tag 為 "Player"

3. Food Prefab（存放到 Assets/Prefabs/Items）：
   - 加入 SpriteRenderer 元件
   - 加入 CircleCollider2D 元件，設定為 Trigger
   - 設定 Tag 為 "Food"

建立完成後，請列出每個 Prefab 的元件配置摘要。
```

**預期結果：**
- `Assets/Prefabs/Characters` 中出現 `SnakeHead.prefab` 和 `SnakeBody.prefab`
- `Assets/Prefabs/Items` 中出現 `Food.prefab`
- 每個 Prefab 包含指定的元件與設定
- Kiro 回覆中顯示每個 Prefab 的元件配置確認

<details>
<summary>🔧 故障排除：批次 Asset 操作</summary>

| 問題 | 原因 | 解決方案 |
|------|------|----------|
| 「部分資料夾建立失敗」 | 資料夾名稱包含特殊字元或路徑過長 | 確認資料夾名稱僅使用英文字母、數字與底線，避免中文或空格 |
| 「移動檔案時發生參照遺失」 | 其他資源或場景正在參照該檔案 | 使用 Unity 的 Move 功能（而非刪除再建立）可自動更新參照，請在指令中明確要求「移動」而非「複製後刪除」 |
| 「Prefab 建立後元件遺失」 | 建立 Prefab 時 Unity 正在重新編譯 | 等待編譯完成後重新執行指令，或在指令中加入「請確認編譯完成後再建立」 |
| 「Tag 設定失敗：Tag 不存在」 | Unity 專案中尚未定義該 Tag | 在指令中加入「如果 Tag 不存在，請先在 Tag Manager 中新增該 Tag」 |
| 「批次操作只完成了一部分」 | 單次指令過於複雜，MCP 執行逾時 | 將批次操作拆分為 2-3 個較小的指令分別執行 |

</details>

---

### 步驟 4：批次重新命名資源

**目標：** 使用自然語言透過 Kiro Power + MCP 批次重新命名資料夾中的資源，統一命名前綴。

**複製以下指令貼入 Kiro IDE：**

```
請將 Assets/Sprites 資料夾中所有 Sprite 資源批次重新命名，加上前綴 'SP_'。例如 SnakeHead 改為 SP_SnakeHead，Food 改為 SP_Food。完成後列出所有被重新命名的檔案。
```

**預期結果：**
- `Assets/Sprites` 資料夾（含子資料夾）中所有 Sprite 資源名稱加上 `SP_` 前綴
- 所有場景與 Prefab 中對這些 Sprite 的參照自動更新（不會產生 Missing Reference）
- Kiro 回覆中列出所有被重新命名的檔案清單，格式類似：

```
📋 批次重新命名結果

已重新命名 4 個 Sprite 資源：
  ✅ SnakeHead → SP_SnakeHead (Assets/Sprites/Snake/)
  ✅ SnakeBody → SP_SnakeBody (Assets/Sprites/Snake/)
  ✅ FoodApple → SP_FoodApple (Assets/Sprites/Food/)
  ✅ GridLine → SP_GridLine (Assets/Sprites/)

所有參照已自動更新，無 Missing Reference。
```

---

## 練習 3：Asset 相依性分析與衝突解決（進階）

### 步驟 1：執行 Asset 相依性分析

**目標：** 使用 AI 分析專案中 Asset 之間的相依關係，找出潛在的問題。

**複製以下指令貼入 Kiro IDE：**

```
請分析目前 Unity 專案中所有 Prefab 的相依性關係。對於每個 Prefab，請列出：

1. 該 Prefab 參照了哪些其他資源（Sprite、Material、Script、其他 Prefab）
2. 該 Prefab 被哪些場景或其他 Prefab 參照
3. 是否有任何遺失的參照（Missing Reference）

請以表格形式呈現分析結果，並標示任何需要注意的問題（例如：循環參照、遺失參照、未使用的資源）。
```

**預期結果：**

AI 會回傳類似以下格式的相依性分析報告：

```
📊 Asset 相依性分析報告

┌─────────────────────────────────────────────────────────┐
│ Prefab: SnakeHead (Assets/Prefabs/Characters/)          │
├─────────────────────────────────────────────────────────┤
│ 參照的資源：                                             │
│   • Sprite: SnakeHead (Assets/Sprites/Snake/)           │
│   • Script: SnakeController (Assets/Scripts/Core/)      │
│   • Material: Default-Sprite (Built-in)                 │
│                                                         │
│ 被參照於：                                               │
│   • Scene: GameScene (Assets/Scenes/)                   │
│                                                         │
│ 狀態：✅ 所有參照正常                                     │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ Prefab: Food (Assets/Prefabs/Items/)                    │
├─────────────────────────────────────────────────────────┤
│ 參照的資源：                                             │
│   • Sprite: FoodSprite (Assets/Sprites/Food/)           │
│   • Script: FoodPickup (Assets/Scripts/Core/)           │
│                                                         │
│ 被參照於：                                               │
│   • Script: FoodSpawner (Assets/Scripts/Core/)          │
│                                                         │
│ 狀態：✅ 所有參照正常                                     │
└─────────────────────────────────────────────────────────┘

⚠️ 發現的問題：
  • 無問題發現，所有參照完整。

📋 建議：
  • 定期執行相依性分析以確保資源參照完整性
  • 刪除資源前先確認無其他資源參照
```

---

### 步驟 2：偵測未使用的 Asset

**目標：** 使用 AI 找出專案中未被任何場景或 Prefab 參照的閒置資源。

**複製以下指令貼入 Kiro IDE：**

```
請掃描目前 Unity 專案的 Assets 資料夾，找出所有未被任何場景（Scene）或 Prefab 參照的資源。請分類列出：

1. 未使用的 Sprite 圖片
2. 未使用的音效檔案
3. 未使用的腳本（沒有掛載到任何 GameObject 上）
4. 未使用的 Material

對於每個未使用的資源，請建議是否應該刪除或保留，並說明理由。
```

**預期結果：**
- Kiro 回覆中列出所有未被參照的資源清單
- 每個資源附帶保留或刪除的建議與理由
- 若所有資源都有被參照，Kiro 會回報專案資源使用狀況良好

---

### 步驟 3：解決 Asset 參照衝突

**目標：** 使用 AI 診斷並修復 Asset 參照遺失的問題。

**複製以下指令貼入 Kiro IDE：**

```
請檢查目前 Unity 專案中是否有任何 Missing Reference 的問題。具體檢查以下項目：

1. 場景中的 GameObject 是否有元件參照到不存在的資源
2. Prefab 中是否有 Script 參照遺失（腳本被刪除或移動）
3. Material 是否有參照到不存在的 Shader 或 Texture

如果發現任何 Missing Reference，請提供修復建議：
- 說明哪個物件的哪個欄位發生參照遺失
- 建議應該重新指向哪個資源
- 如果無法自動修復，說明需要手動操作的步驟

如果沒有發現問題，請確認專案參照完整性狀態良好。
```

**預期結果：**
- Kiro 回覆中列出所有 Missing Reference 問題（若有）
- 每個問題附帶具體的修復建議
- 若無問題，確認專案參照完整性良好
- 修復建議包含可直接執行的操作步驟

<details>
<summary>🔧 故障排除：相依性分析與衝突解決</summary>

| 問題 | 原因 | 解決方案 |
|------|------|----------|
| 「無法分析相依性：專案過大」 | 專案資源數量超過 MCP 單次處理上限 | 將分析範圍縮小到特定資料夾，例如「請只分析 Assets/Prefabs 資料夾中的相依性」 |
| 「分析結果不完整」 | 部分資源正在被 Unity 編譯或鎖定中 | 確認 Unity Editor 不在編譯狀態（右下角無進度條），然後重新執行分析 |
| 「修復參照後出現新的錯誤」 | 修復操作觸發了連鎖的參照更新 | 重新執行一次完整的相依性分析，確認所有參照已正確更新 |
| 「找不到建議的替代資源」 | 建議的資源尚未匯入專案 | 先完成資源匯入（練習 1），再回來執行相依性修復 |
| 「相依性分析顯示循環參照」 | 兩個 Prefab 互相參照對方 | 重構其中一個 Prefab，將共用邏輯抽取到獨立的 ScriptableObject 或 Manager 腳本中 |

</details>

---

## 練習 4：AI 生成音效與動畫資源（進階）

### 步驟 1：使用自然語言生成音效

**目標：** 使用自然語言透過 Kiro Power + MCP 直接生成遊戲所需的音效資源，無需外部音效編輯軟體。

**複製以下指令貼入 Kiro IDE：**

```
請為 2D 貪食蛇遊戲生成以下音效資源：1) 一個短促的「吃到食物」音效（清脆的叮咚聲，時長 0.3 秒），儲存為 Assets/Audio/SFX/EatFood.wav。2) 一個低沉的「遊戲結束」音效（下降音調，時長 1 秒），儲存為 Assets/Audio/SFX/GameOver.wav。生成後請設定 AudioClip 的 Load Type 為 Decompress On Load。
```

**預期結果：**
- `Assets/Audio/SFX/` 資料夾中出現 `EatFood.wav` 與 `GameOver.wav` 兩個音效檔案
- `EatFood.wav` 為短促清脆的叮咚聲，時長約 0.3 秒
- `GameOver.wav` 為低沉下降音調，時長約 1 秒
- 兩個 AudioClip 的 Import Settings 中 Load Type 設定為 `Decompress On Load`
- 可在 Unity Editor 的 Inspector 中預覽播放音效確認效果

---

### 步驟 2：使用自然語言生成動畫

**目標：** 使用自然語言透過 Kiro Power + MCP 為遊戲物件建立動畫與 Animator Controller。

**複製以下指令貼入 Kiro IDE：**

```
請為蛇頭物件建立一個簡單的閒置動畫（Idle Animation）。動畫效果為蛇頭每 0.5 秒輕微縮放一次（Scale 從 0.9 到 1.0 再回到 0.9），營造呼吸感。將動畫儲存為 Assets/Animations/SnakeHead_Idle.anim，並建立對應的 Animator Controller 指定到 Snake/SnakeHead 物件。
```

**預期結果：**
- `Assets/Animations/` 資料夾中出現 `SnakeHead_Idle.anim` 動畫檔案
- 動畫包含 Scale 屬性的關鍵幀：0s → (0.9, 0.9, 1)、0.25s → (1, 1, 1)、0.5s → (0.9, 0.9, 1)
- 建立對應的 Animator Controller（例如 `SnakeHead_AC.controller`）
- Animator Controller 已指定到 `Snake/SnakeHead` 物件的 Animator 組件
- 在 Play Mode 下可以看到蛇頭呈現輕微的呼吸縮放效果

---

### 步驟 3：使用自然語言編輯音訊

**目標：** 使用自然語言透過 Kiro Power + MCP 對已有的音效檔案進行後製編輯。

**複製以下指令貼入 Kiro IDE：**

```
請將 Assets/Audio/SFX/EatFood.wav 音效進行以下編輯：1) 將音量提高 20%，2) 在開頭加入 0.05 秒的淡入效果，3) 在結尾加入 0.1 秒的淡出效果。編輯完成後覆蓋原檔案。
```

**預期結果：**
- `Assets/Audio/SFX/EatFood.wav` 檔案已更新
- 音效音量比原始版本提高 20%
- 音效開頭有 0.05 秒的淡入效果（音量從 0 漸增）
- 音效結尾有 0.1 秒的淡出效果（音量漸減至 0）
- 在 Unity Editor 的 Inspector 中預覽播放可聽到淡入淡出效果

<details>
<summary>🔧 故障排除：AI 生成音效與動畫</summary>

| 問題 | 原因 | 解決方案 |
|------|------|----------|
| 「無法生成音效檔案」 | MCP 工具不支援音效生成或版本過舊 | 確認 Unity MCP 套件為最新版本，或改用描述性指令請 AI 建立 AudioSource 佔位設定 |
| 「動畫關鍵幀不正確」 | 動畫曲線的時間點或數值設定有誤 | 在 Unity Editor 的 Animation 視窗中手動調整關鍵幀數值 |
| 「Animator Controller 未生效」 | SnakeHead 物件缺少 Animator 組件 | 確認 Snake/SnakeHead 物件已加入 Animator 組件，並指定正確的 Controller |
| 「音訊編輯後無聲音」 | 音量調整或淡入淡出參數導致音量過低 | 重新執行編輯指令，調整音量提升比例或縮短淡入淡出時間 |
| 「生成的音效品質不佳」 | 生成參數描述不夠具體 | 在指令中加入更多音效特徵描述，例如頻率範圍、波形類型等 |

</details>

---

## Asset 操作失敗的通用故障排除指引

<details>
<summary>🔧 通用故障排除：MCP 連線與 Asset 操作</summary>

### 連線問題

| 問題 | 原因 | 解決方案 |
|------|------|----------|
| 「MCP Server 無回應」 | MCP Server 未啟動或已斷線 | 在 Unity Editor 中開啟 Window → MCP Window，確認狀態為 Connected。若顯示 Disconnected，點擊 Reconnect |
| 「操作逾時」 | Unity Editor 正在執行耗時操作（如匯入大型資源） | 等待 Unity Editor 右下角的進度條完成，然後重新嘗試。若持續逾時，重啟 MCP Server |
| 「權限不足」 | 嘗試操作唯讀資源或系統資料夾 | 確認操作目標在 Assets 資料夾內，避免操作 Library、Packages 等系統資料夾 |

### Asset 操作問題

| 問題 | 原因 | 解決方案 |
|------|------|----------|
| 「資源匯入後看不到」 | Unity Editor 尚未重新整理 Project 視窗 | 在 Project 視窗中按右鍵選擇 Refresh，或按 Ctrl+R 強制重新整理 |
| 「移動資源後場景中物件消失」 | 場景中的參照路徑已失效 | 使用 Unity 內建的 Move 功能會自動更新參照；若已發生，重新將資源拖曳到對應欄位 |
| 「Prefab 修改未儲存」 | Prefab 修改需要明確的 Apply 操作 | 在指令中加入「並儲存 Prefab 的變更」，或手動在 Inspector 中點擊 Overrides → Apply All |

### 替代操作方式

如果自然語言指令持續失敗，可以嘗試以下替代描述方式：

**原始指令失敗時：**
```
請建立資料夾 Assets/Sprites/Snake
```

**替代描述方式：**
```
請在 Unity Editor 的 Project 視窗中，於 Assets 資料夾下建立一個新的子資料夾，名稱為 Sprites，然後在 Sprites 資料夾下再建立一個子資料夾，名稱為 Snake
```

> 💡 **提示：** 當簡短指令失敗時，嘗試用更詳細的步驟描述來引導 AI。將一個複雜操作拆解為多個簡單步驟通常能提高成功率。

</details>

---

## 自我檢核清單

完成本模組後，請確認以下項目：

- [ ] 我能使用自然語言匯入圖片資源到 Unity 專案中
- [ ] 我能使用自然語言匯入音效資源並設定匯入參數
- [ ] 我能使用自然語言搜尋專案中特定類型的 Asset
- [ ] 我能使用自然語言生成 Sprite 與 Texture 資源
- [ ] 我能使用自然語言生成 Material 並指定到場景物件
- [ ] 我能使用自然語言建立完整的 Asset 資料夾結構
- [ ] 我能使用自然語言批次移動與重新命名 Asset
- [ ] 我能使用自然語言批次建立 Prefab 並設定元件
- [ ] 我能使用自然語言批次重新命名資源並統一命名規則
- [ ] 我理解 AI 進行 Asset 相依性分析的流程與結果格式
- [ ] 我能使用自然語言偵測未使用的 Asset
- [ ] 我能使用自然語言診斷並修復 Asset 參照衝突
- [ ] 我能使用自然語言生成音效資源
- [ ] 我能使用自然語言生成動畫與 Animator Controller
- [ ] 我能使用自然語言編輯音訊檔案（音量、淡入淡出）
- [ ] 我知道 Asset 操作失敗時的故障排除步驟與替代描述方式

---

## 導航

[← 上一模組：實作練習 — 場景建構](06-exercise-scene.md) | [返回主目錄](../README.md) | [下一模組：實作練習 — Build 與品質檢查 →](08-exercise-build.md)
