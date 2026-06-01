# 實作練習 — 使用 AI 建構遊戲場景

[← 返回主目錄](../README.md)

> 📍 遊戲 PM 時間軸：**開發實作**

| 預估時間 | 難度等級 | 前置模組 |
|----------|----------|----------|
| 35 分鐘  | 🟡 中級  | [05 - 使用 Kiro Spec 建立開發任務](05-spec-tasks.md) |

## 學習目標

- 學會從 Tasks 清單中選取場景建構任務並理解其執行順序
- 掌握以自然語言透過 Kiro Power + MCP 在 Unity Editor 中建構遊戲場景
- 體驗 AI 輔助建立 GameObject、設定 Transform、配置 Component 的完整流程
- 學會驗證 MCP 操作結果是否符合預期
- 掌握 MCP 操作失敗時的故障排除技巧

---

## 從 Tasks 清單選取場景建構任務

在上一模組中，我們已經生成了完整的任務清單。現在要從中選取場景建構相關的任務來實際執行。

### 場景建構任務在整體流程中的位置

場景建構是所有開發工作的基礎，必須最先完成。以下是場景建構任務與其他任務的相依關係：

```mermaid
flowchart TD
    T1[1.1 建立遊戲主場景<br/>🎯 本模組重點] --> T2[1.2 設定場地邊界<br/>🎯 本模組重點]
    T1 --> T3[1.3 建立遊戲背景<br/>🎯 本模組重點]
    T2 --> T4[2.1 蛇的移動控制]
    T2 --> T5[2.2 食物生成]
    T3 --> T6[3.1 蛇的 Prefab]

    style T1 fill:#c8e6c9,stroke:#388e3c,stroke-width:3px
    style T2 fill:#c8e6c9,stroke:#388e3c,stroke-width:3px
    style T3 fill:#c8e6c9,stroke:#388e3c,stroke-width:3px
    style T4 fill:#e3f2fd,stroke:#90caf9
    style T5 fill:#e3f2fd,stroke:#90caf9
    style T6 fill:#fff9c4,stroke:#f9a825
```

### 本模組執行的任務

| 步驟 | 對應任務 | 說明 | 前置相依 |
|------|----------|------|----------|
| 步驟 1 | 1.1 建立遊戲主場景 | 建立場景、設定攝影機與遊戲格線地形 | 無（起始任務） |
| 步驟 2 | 1.2 設定場地邊界與角色放置 | 建立邊界碰撞器並放置蛇的初始位置 | 步驟 1 完成 |
| 步驟 3 | 1.3 建立障礙物與背景配置 | 配置場地邊界視覺物件與背景格線 | 步驟 1 完成 |

> ⚠️ **重要提醒：** 請確保你已完成 [模組 01](01-kiro-power-setup.md) 的 Kiro Power 安裝與 MCP 連線設定，且 Unity Editor 已開啟並連線成功。

---

## 步驟 1：建立遊戲場景與地形格線

**目標：** 在 Unity Editor 中建立 2D 貪食蛇遊戲的主場景，設定正交攝影機並建立 20x20 的遊戲格線地形。

**操作指引：**

1. 確認 Unity Editor 已開啟且 MCP 連線正常
2. 在 Kiro IDE 的聊天面板中，複製以下指令貼入執行

**複製以下指令貼入 Kiro IDE：**

```
請在 Unity Editor 中執行以下場景建構操作：

1. 建立一個新的 2D 場景，命名為 GamePlay
2. 設定 Main Camera 為正交投影模式（Orthographic），攝影機的 Position 設為 (0, 0, -10)，Orthographic Size 設為 11，Background Color 設為深灰色 (RGB: 30, 30, 30)
3. 建立一個空的 GameObject 命名為 Grid，Position 設為 (0, 0, 0)，作為遊戲格線的父物件
4. 在 Grid 底下建立一個子物件命名為 GridBackground，加入 SpriteRenderer 組件，設定 Color 為深綠色 (RGB: 20, 60, 20)，Transform Scale 設為 (20, 20, 1) 代表 20x20 的遊戲區域

請確認所有物件都已正確建立並回報結果。
```

### 預期結果驗證

操作完成後，在 Unity Editor 中確認以下項目：

| 驗證項目 | 預期值 |
|----------|--------|
| 場景名稱 | GamePlay |
| Main Camera → Projection | Orthographic |
| Main Camera → Position | (0, 0, -10) |
| Main Camera → Orthographic Size | 11 |
| Main Camera → Background | RGB(30, 30, 30) |
| Grid → Position | (0, 0, 0) |
| Grid/GridBackground → SpriteRenderer | 存在 |
| Grid/GridBackground → SpriteRenderer Color | RGB(20, 60, 20) |
| Grid/GridBackground → Transform Scale | (20, 20, 1) |

**在 Unity Editor 中的確認方式：**

1. 在 Hierarchy 面板中確認存在 `Main Camera`、`Grid`、`Grid/GridBackground` 物件
2. 選取 `Main Camera`，在 Inspector 面板確認 Camera 組件的 Projection 為 Orthographic
3. 選取 `Grid/GridBackground`，確認 SpriteRenderer 組件存在且 Scale 為 (20, 20, 1)

<details>
<summary>🔧 故障排除：步驟 1 常見問題</summary>

| 問題 | 可能原因 | 解決方案 |
|------|----------|----------|
| MCP 回傳「無法建立場景」 | Unity Editor 未開啟或 MCP Window 未啟動 | 確認 Unity Editor 已開啟，並從選單 Window → MCP 開啟 MCP Window |
| 攝影機設定未生效 | 場景中存在多個 Camera 物件 | 刪除多餘的 Camera，僅保留一個 Main Camera |
| GridBackground 未顯示 | SpriteRenderer 缺少 Sprite 資源 | 這是正常的，目前僅設定顏色作為底色，後續會加入格線 Sprite |
| 回傳「找不到 GameObject」 | 物件名稱拼寫錯誤或層級結構不正確 | 確認 Hierarchy 中的物件名稱完全一致 |

**替代自然語言描述（若上方指令失敗）：**

```
在 Unity 中幫我建立一個新場景叫做 GamePlay。把攝影機改成正交模式，大小設為 11，位置放在 (0, 0, -10)，背景色用深灰色。然後建立一個叫 Grid 的空物件放在原點，裡面再建一個叫 GridBackground 的子物件，加上 SpriteRenderer 設成深綠色，大小放大到 20x20。
```

</details>

---

## 步驟 2：設定場地邊界與角色放置

**目標：** 建立遊戲場地的四面邊界碰撞器，並放置蛇的初始位置物件。

**操作指引：**

1. 確認步驟 1 已完成，場景中存在 Grid 物件
2. 在 Kiro IDE 的聊天面板中，複製以下指令貼入執行

**複製以下指令貼入 Kiro IDE：**

```
請在目前的 GamePlay 場景中執行以下操作：

1. 在 Grid 底下建立一個空的 GameObject 命名為 Boundaries，Position 設為 (0, 0, 0)
2. 在 Boundaries 底下建立 4 個邊界物件：
   - TopWall：Position (0, 10, 0)，加入 BoxCollider2D 組件，Size 設為 (20, 1)
   - BottomWall：Position (0, -10, 0)，加入 BoxCollider2D 組件，Size 設為 (20, 1)
   - LeftWall：Position (-10, 0, 0)，加入 BoxCollider2D 組件，Size 設為 (1, 20)
   - RightWall：Position (10, 0, 0)，加入 BoxCollider2D 組件，Size 設為 (1, 20)
3. 將所有 Wall 物件的 Tag 設為 Wall（如果 Tag 不存在請先建立）
4. 建立一個空的 GameObject 命名為 Snake，Position 設為 (0, 0, 0)
5. 在 Snake 底下建立一個子物件命名為 SnakeHead，Position 設為 (0, 0, 0)，加入 SpriteRenderer 組件設定 Color 為亮綠色 (RGB: 0, 255, 0)，加入 BoxCollider2D 組件，Transform Scale 設為 (0.9, 0.9, 1)

請確認所有物件建立完成並回報各物件的 Transform 數值。
```

### 預期結果驗證

操作完成後，在 Unity Editor 中確認以下項目：

| 驗證項目 | 預期值 |
|----------|--------|
| Grid/Boundaries → Position | (0, 0, 0) |
| Grid/Boundaries/TopWall → Position | (0, 10, 0) |
| Grid/Boundaries/TopWall → BoxCollider2D Size | (20, 1) |
| Grid/Boundaries/BottomWall → Position | (0, -10, 0) |
| Grid/Boundaries/BottomWall → BoxCollider2D Size | (20, 1) |
| Grid/Boundaries/LeftWall → Position | (-10, 0, 0) |
| Grid/Boundaries/LeftWall → BoxCollider2D Size | (1, 20) |
| Grid/Boundaries/RightWall → Position | (10, 0, 0) |
| Grid/Boundaries/RightWall → BoxCollider2D Size | (1, 20) |
| 所有 Wall 物件 → Tag | Wall |
| Snake → Position | (0, 0, 0) |
| Snake/SnakeHead → Position | (0, 0, 0) |
| Snake/SnakeHead → SpriteRenderer Color | RGB(0, 255, 0) |
| Snake/SnakeHead → BoxCollider2D | 存在 |
| Snake/SnakeHead → Transform Scale | (0.9, 0.9, 1) |

**在 Unity Editor 中的確認方式：**

1. 在 Hierarchy 面板展開 `Grid → Boundaries`，確認存在 4 個 Wall 子物件
2. 逐一選取每個 Wall 物件，在 Inspector 確認 Position 與 BoxCollider2D Size
3. 選取任一 Wall 物件，確認 Tag 欄位顯示為 `Wall`
4. 在 Hierarchy 確認存在 `Snake → SnakeHead` 層級結構
5. 選取 `SnakeHead`，確認 SpriteRenderer 顏色為亮綠色且 Scale 為 (0.9, 0.9, 1)

<details>
<summary>🔧 故障排除：步驟 2 常見問題</summary>

| 問題 | 可能原因 | 解決方案 |
|------|----------|----------|
| Tag「Wall」無法設定 | Unity 專案中尚未定義此 Tag | 在 Unity Editor 中手動新增：Edit → Project Settings → Tags and Layers → 新增 Wall Tag |
| BoxCollider2D Size 不正確 | MCP 可能將 Size 解讀為 Scale | 手動在 Inspector 中調整 BoxCollider2D 的 Size 數值 |
| SnakeHead 看不到 | SpriteRenderer 沒有指定 Sprite | 這是正常的，顏色設定會在有 Sprite 時顯示；可暫時在 Inspector 中指定一個預設的 Square Sprite |
| 物件未建立在正確的父物件下 | 自然語言描述的層級關係不夠明確 | 在 Hierarchy 中手動拖曳物件到正確的父物件下 |

**替代自然語言描述（若上方指令失敗）：**

```
在 Unity 場景的 Grid 物件裡面，建立一個叫 Boundaries 的空物件。然後在 Boundaries 裡面建立四面牆壁：上牆放在 y=10 位置，下牆放在 y=-10，左牆放在 x=-10，右牆放在 x=10。每面牆都要加上 BoxCollider2D，水平的牆寬度 20 高度 1，垂直的牆寬度 1 高度 20。所有牆壁的 Tag 設為 Wall。另外在場景根層級建立一個 Snake 空物件，裡面放一個 SnakeHead 子物件，加上綠色的 SpriteRenderer 和 BoxCollider2D，大小縮為 0.9。
```

</details>

---

## 步驟 3：建立障礙物邊界視覺與背景配置

**目標：** 為場地邊界加入視覺呈現（讓玩家能看到邊界），並配置遊戲背景的格線效果與食物生成點。

**操作指引：**

1. 確認步驟 1 和步驟 2 已完成
2. 在 Kiro IDE 的聊天面板中，複製以下指令貼入執行

**複製以下指令貼入 Kiro IDE：**

```
請在目前的 GamePlay 場景中執行以下操作：

1. 為 Grid/Boundaries 底下的每個 Wall 物件加入 SpriteRenderer 組件：
   - TopWall：SpriteRenderer Color 設為灰色 (RGB: 100, 100, 100)，Transform Scale 設為 (20, 1, 1)
   - BottomWall：SpriteRenderer Color 設為灰色 (RGB: 100, 100, 100)，Transform Scale 設為 (20, 1, 1)
   - LeftWall：SpriteRenderer Color 設為灰色 (RGB: 100, 100, 100)，Transform Scale 設為 (1, 20, 1)
   - RightWall：SpriteRenderer Color 設為灰色 (RGB: 100, 100, 100)，Transform Scale 設為 (1, 20, 1)

2. 建立一個空的 GameObject 命名為 FoodSpawnArea，Position 設為 (0, 0, 0)，加入一個 BoxCollider2D 組件設為 Trigger 模式（Is Trigger = true），Size 設為 (18, 18) 代表食物可生成的安全區域（排除邊界）

3. 建立一個空的 GameObject 命名為 GameManager，Position 設為 (0, 0, 0)，這個物件將用於掛載遊戲管理腳本

4. 建立一個空的 GameObject 命名為 UICanvas，加入 Canvas 組件，設定 Render Mode 為 Screen Space - Overlay，並在底下建立一個子物件命名為 ScoreText，加入 Text（或 TextMeshPro）組件

請確認所有物件建立完成並回報結果。
```

### 預期結果驗證

操作完成後，在 Unity Editor 中確認以下項目：

| 驗證項目 | 預期值 |
|----------|--------|
| Grid/Boundaries/TopWall → SpriteRenderer | 存在 |
| Grid/Boundaries/TopWall → SpriteRenderer Color | RGB(100, 100, 100) |
| Grid/Boundaries/TopWall → Transform Scale | (20, 1, 1) |
| Grid/Boundaries/BottomWall → Transform Scale | (20, 1, 1) |
| Grid/Boundaries/LeftWall → Transform Scale | (1, 20, 1) |
| Grid/Boundaries/RightWall → Transform Scale | (1, 20, 1) |
| FoodSpawnArea → Position | (0, 0, 0) |
| FoodSpawnArea → BoxCollider2D Is Trigger | true |
| FoodSpawnArea → BoxCollider2D Size | (18, 18) |
| GameManager → Position | (0, 0, 0) |
| UICanvas → Canvas 組件 | 存在 |
| UICanvas → Canvas Render Mode | Screen Space - Overlay |
| UICanvas/ScoreText → Text 組件 | 存在 |

**在 Unity Editor 中的確認方式：**

1. 選取各 Wall 物件，確認 Inspector 中 SpriteRenderer 組件存在且顏色為灰色
2. 在 Scene 視圖中確認可以看到灰色的邊界框圍繞著深綠色的遊戲區域
3. 選取 `FoodSpawnArea`，確認 BoxCollider2D 的 Is Trigger 勾選為 true，Size 為 (18, 18)
4. 確認 Hierarchy 中存在 `GameManager` 物件（目前為空物件，後續會掛載腳本）
5. 確認 `UICanvas` 存在 Canvas 組件，且底下有 `ScoreText` 子物件

<details>
<summary>🔧 故障排除：步驟 3 常見問題</summary>

| 問題 | 可能原因 | 解決方案 |
|------|----------|----------|
| Wall 的 SpriteRenderer 不顯示 | 缺少 Sprite 資源，僅有顏色設定 | 在 SpriteRenderer 的 Sprite 欄位選擇 Unity 內建的 Square Sprite（Knob 或 UISprite） |
| Canvas 建立失敗 | MCP 可能不支援直接建立 UI 元件 | 在 Unity Editor 中手動建立：右鍵 Hierarchy → UI → Canvas，再建立 Text 子物件 |
| TextMeshPro 未安裝 | 專案未匯入 TextMeshPro 套件 | 使用一般的 UI Text 組件替代，或透過 Package Manager 安裝 TextMeshPro |
| FoodSpawnArea 的 Trigger 未設定 | MCP 可能未正確設定 Is Trigger 屬性 | 手動在 Inspector 中勾選 BoxCollider2D 的 Is Trigger 選項 |
| 物件層級結構混亂 | 多次執行指令導致重複建立 | 刪除重複的物件，保留正確層級結構的那一組 |

**替代自然語言描述（若上方指令失敗）：**

```
幫我在 Unity 場景中做以下事情：把四面牆壁都加上 SpriteRenderer 設成灰色，讓玩家能看到邊界。上下牆的 Scale 設為 (20, 1, 1)，左右牆設為 (1, 20, 1)。然後建立一個叫 FoodSpawnArea 的物件放在原點，加一個 18x18 大小的 BoxCollider2D 並設為 Trigger。再建立一個空的 GameManager 物件和一個帶有 Canvas 的 UICanvas 物件，Canvas 裡面放一個 ScoreText 文字物件。
```

</details>

---

## 步驟 4：從參考圖片建構場景

**目標：** 使用參考圖片（截圖或概念圖）透過 Kiro Power + MCP 分析圖片內容，並在 Unity 場景中自動建構對應的佈局。

**操作指引：**

1. 準備一張遊戲場景的參考圖片（可以是其他遊戲的截圖、手繪草稿或概念圖）
2. 將圖片放置在專案資料夾中或直接貼入 Kiro IDE 聊天面板
3. 複製以下指令貼入 Kiro IDE

**複製以下指令貼入 Kiro IDE：**

```
請分析這張參考圖片，識別其中的場景元素（地面、天空、物件），然後在 Unity 場景中建構對應的佈局。將識別到的元素建立為 GameObject，並設定適當的位置與大小比例。
```

**預期結果：**
- Kiro 透過 MCP 分析參考圖片中的視覺元素
- 自動識別場景中的主要物件（例如：地面、背景、角色位置、道具位置）
- 在 Unity 場景中建立對應的 GameObject，並依據圖片中的相對位置設定 Transform
- 回傳建構報告，列出每個識別到的元素與對應建立的 GameObject 名稱、位置

**範例回傳格式：**
```
📷 參考圖片分析結果

識別到的場景元素：
  1. 綠色地面區域 → 建立 Ground (Position: 0, -5, 0, Scale: 20, 1, 1)
  2. 藍色天空背景 → 建立 SkyBackground (Position: 0, 3, 1, Scale: 20, 10, 1)
  3. 左側樹木物件 → 建立 Tree_Left (Position: -6, -2, 0, Scale: 2, 4, 1)
  4. 右側岩石物件 → 建立 Rock_Right (Position: 7, -4, 0, Scale: 1.5, 1, 1)
  5. 中央角色位置 → 建立 PlayerSpawnPoint (Position: 0, -3, 0)

✅ 已在 Unity 場景中建立 5 個 GameObject，佈局與參考圖片一致。
```

<details>
<summary>🔧 故障排除：步驟 4 常見問題</summary>

| 問題 | 可能原因 | 解決方案 |
|------|----------|----------|
| 圖片無法識別 | 圖片格式不支援或解析度過低 | 使用 PNG 或 JPG 格式，建議解析度至少 512x512 |
| 識別結果不準確 | 參考圖片過於抽象或複雜 | 使用較簡單、元素清晰的參考圖片，或在指令中補充描述 |
| 建立的物件位置偏差大 | 圖片比例與場景比例不一致 | 在指令中明確指定場景的座標範圍，例如「場景範圍為 -10 到 10」 |
| MCP 無回應 | 圖片檔案過大超過傳輸限制 | 將圖片壓縮至 2MB 以下再重新嘗試 |

**替代自然語言描述（若上方指令失敗）：**

```
我有一張遊戲場景的參考圖片。圖片中有一個綠色的地面佔據下方三分之一，上方是藍色天空，左邊有一棵樹，右邊有一塊石頭，中間是角色站立的位置。請根據這個描述在 Unity 場景中建立對應的 GameObject 並設定合理的位置。
```

</details>

---

## 步驟 5：使用自然語言設定 Cinemachine 攝影機

**目標：** 使用自然語言透過 Kiro Power + MCP 設定 Cinemachine Virtual Camera，實現攝影機自動追蹤遊戲角色。

**操作指引：**

1. 確認專案已安裝 Cinemachine 套件（可透過 Package Manager 安裝）
2. 確認場景中已存在 Snake/SnakeHead 物件（步驟 2 已建立）
3. 複製以下指令貼入 Kiro IDE

**複製以下指令貼入 Kiro IDE：**

```
請在場景中設定一個 Cinemachine Virtual Camera，追蹤 Snake 物件。設定 Follow 目標為 Snake/SnakeHead，Body 使用 Framing Transposer，Lens 的 Orthographic Size 設為 12，Dead Zone 設為 0.1。
```

**預期結果：**
- 場景中建立一個新的 GameObject，掛載 `CinemachineVirtualCamera` 組件
- Virtual Camera 的 Follow 目標設定為 `Snake/SnakeHead`
- Body 演算法設定為 `Framing Transposer`
- Lens 設定為 Orthographic 模式，Orthographic Size 為 12
- Dead Zone Width 與 Dead Zone Height 設定為 0.1
- 在 Play Mode 下，攝影機會自動跟隨蛇頭移動，並在蛇頭接近畫面邊緣時平滑移動

**驗證方式：**

| 驗證項目 | 預期值 |
|----------|--------|
| CinemachineVirtualCamera 組件 | 存在 |
| Follow 目標 | Snake/SnakeHead |
| Body → Framing Transposer | 已設定 |
| Lens → Orthographic Size | 12 |
| Dead Zone Width / Height | 0.1 |

<details>
<summary>🔧 故障排除：步驟 5 常見問題</summary>

| 問題 | 可能原因 | 解決方案 |
|------|----------|----------|
| 找不到 Cinemachine 組件 | 專案未安裝 Cinemachine 套件 | 開啟 Window → Package Manager，搜尋 Cinemachine 並安裝 |
| Follow 目標為 None | Snake/SnakeHead 物件不存在或名稱不符 | 確認 Hierarchy 中存在 Snake/SnakeHead 物件，名稱完全一致 |
| 攝影機不跟隨 | Main Camera 未掛載 CinemachineBrain | 選取 Main Camera，確認已自動加入 CinemachineBrain 組件 |
| Dead Zone 設定無效 | Framing Transposer 未正確配置 | 手動在 Inspector 中展開 Body → Framing Transposer，調整 Dead Zone 數值 |

**替代自然語言描述（若上方指令失敗）：**

```
幫我在 Unity 場景中加入一個 Cinemachine 虛擬攝影機。讓它跟著 Snake 底下的 SnakeHead 物件移動。攝影機用正交模式，大小設為 12，追蹤時留一點死區（0.1）讓畫面不會太敏感。Body 模式用 Framing Transposer。
```

</details>

---

## 場景建構完成後的 Hierarchy 總覽

完成以上五個步驟後，你的 Unity Editor Hierarchy 面板應呈現以下結構：

```
GamePlay Scene
├── Main Camera (含 CinemachineBrain)
├── CM vcam1 (CinemachineVirtualCamera，Follow: Snake/SnakeHead)
├── Grid
│   ├── GridBackground
│   └── Boundaries
│       ├── TopWall
│       ├── BottomWall
│       ├── LeftWall
│       └── RightWall
├── Snake
│   └── SnakeHead
├── FoodSpawnArea
├── GameManager
├── [從參考圖片建立的物件]（依圖片內容而異）
└── UICanvas
    └── ScoreText
```

---

## 自我檢核清單

完成本模組後，請確認以下項目：

- [ ] 我已從 Tasks 清單中識別出場景建構任務，並理解其在整體流程中的優先順序
- [ ] 我已成功使用自然語言指令建立 GamePlay 場景並設定正交攝影機
- [ ] 我已建立 20x20 的遊戲格線地形（GridBackground）
- [ ] 我已建立四面邊界碰撞器（TopWall、BottomWall、LeftWall、RightWall）並設定正確的 Position 與 BoxCollider2D Size
- [ ] 我已放置蛇的初始位置物件（Snake/SnakeHead）並配置 SpriteRenderer 與 BoxCollider2D
- [ ] 我已建立障礙物邊界的視覺呈現（Wall 物件的 SpriteRenderer）
- [ ] 我已建立 FoodSpawnArea、GameManager、UICanvas 等輔助物件
- [ ] 我能使用參考圖片引導 Kiro Power 建構場景
- [ ] 我能使用自然語言設定 Cinemachine 攝影機追蹤遊戲角色
- [ ] 我的 Hierarchy 結構與預期總覽一致
- [ ] 我理解 MCP 操作失敗時如何使用替代自然語言描述或手動修正

---

## 導航

[← 上一模組：使用 Kiro Spec 建立開發任務](05-spec-tasks.md) | [返回主目錄](../README.md) | [下一模組：實作練習 — 資源管理 →](07-exercise-assets.md)
