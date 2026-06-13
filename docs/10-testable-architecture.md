# 可測試架構與正確性驗證

[← 返回主目錄](../README.md)

> 📍 遊戲 PM 時間軸：**技術設計（深化）**

| 預估時間 | 難度等級 | 前置模組 |
|----------|----------|----------|
| 35 分鐘 | 🔴 進階 | [04 - 使用 Kiro Spec 進行技術設計](04-spec-design.md) |

## 學習目標

- 理解分層架構（Layered Architecture）的分層原則與相依方向
- 學會將遊戲邏輯切分為純邏輯 Core 層與 Components / Rendering / UI 層
- 理解為何「Core 層不相依 MonoBehaviour」是可測試性的關鍵
- 學會為 Core 層定義正確性屬性（Correctness Property）
- 學會撰寫並執行 Unity EditMode 屬性測試（Property-Based Test）
- 學會解讀屬性測試失敗的反例（counterexample）並定位邏輯錯誤

> 💡 **為什麼需要這個模組？** 許多以 AI 產出的遊戲「能跑但品質差」，根因在於邏輯與 Unity 執行期物件（MonoBehaviour）糾纏在一起，導致無法測試、難以維護，經典錯誤也難以攔截。本模組教你把核心邏輯抽離成可測試的純邏輯層，並用屬性測試在實作早期就抓出 bug。

---

## 一、分層架構（Layered Architecture）

分層架構將遊戲程式碼依職責切分為四層，相依方向一律由上層指向下層，**不可反向**：

```mermaid
flowchart TD
    UI["SnakeGame.UI<br/>UIManager / StartPanel / PausePanel / GameOverPanel"]
    Rendering["SnakeGame.Rendering<br/>GridRenderer / ColorConfig"]
    Components["SnakeGame.Components（MonoBehaviour）<br/>GameManager / SnakeController / InputController<br/>FoodSpawner / ScoreManager / CollisionDetector / PauseHandler"]
    Core["SnakeGame.Core（純邏輯）<br/>GameState / Direction / GridConfig / SnakeGrid<br/>CollisionChecker / FoodPlacer / InputValidator / ScoreCalculator"]

    UI --> Components
    Rendering --> Components
    Components --> Core
```

### 相依規則

- 相依方向：**UI / Rendering → Components → Core**
- **Core 層不得相依任何 MonoBehaviour 或 UnityEngine 執行期物件**，僅含純資料與純函式邏輯
- 正因如此，Core 層可在 Unity EditMode 測試中以單元測試與屬性測試獨立驗證，無需進入 Play Mode、無需實例化 GameObject

### 四層職責對照

| 層 | 命名空間 | 主要類別 | 職責 | 可測試性 |
|----|----------|----------|------|----------|
| Core | `SnakeGame.Core` | GameState、Direction、GridConfig、SnakeGrid、CollisionChecker、FoodPlacer、InputValidator、ScoreCalculator | 純遊戲邏輯：格盤狀態、方向有效性、碰撞判定、食物放置、計分 | 單元測試 + 屬性測試（EditMode） |
| Components | `SnakeGame.Components` | GameManager、SnakeController、InputController、FoodSpawner、ScoreManager、CollisionDetector、PauseHandler | MonoBehaviour 行為：驅動 Core 邏輯、處理輸入、管理 FSM 與生命週期 | 整合測試 / PlayMode（選用） |
| Rendering | `SnakeGame.Rendering` | GridRenderer、ColorConfig | 視覺呈現：格盤與邊框繪製、顏色設定（含硬編碼後備） | 視覺檢查 |
| UI | `SnakeGame.UI` | UIManager、StartPanel、PausePanel、GameOverPanel | 介面面板與狀態切換顯示 | 視覺 / 互動檢查 |

---

## 二、功能歸入正確分層的判斷準則

當你（或 AI）新增一段邏輯時，用以下準則判斷它該放在哪一層：

| 問題 | 若答案為「是」 | 歸入 |
|------|----------------|------|
| 這段邏輯需要 `transform`、`GameObject`、`Time.deltaTime` 或任何 UnityEngine 執行期物件嗎？ | 不需要 → 純邏輯 | **Core** |
| 這段邏輯只是「輸入 → 計算 → 輸出」且結果可預測嗎？ | 是 | **Core** |
| 這段邏輯需要在每幀 / 每 tick 被 Unity 生命週期驅動嗎？ | 是 | **Components** |
| 這段邏輯負責繪製格線、設定顏色、攝影機嗎？ | 是 | **Rendering** |
| 這段邏輯負責切換面板、更新文字、回應按鈕嗎？ | 是 | **UI** |

### 分層檢核清單

- [ ] Core 層的所有類別都沒有 `using UnityEngine;`（或僅用到 `Vector2Int` 這類純數值結構）
- [ ] Core 層的所有類別都不是 `MonoBehaviour`
- [ ] Components 層的 MonoBehaviour 只負責「驅動」Core，不自己重寫遊戲邏輯
- [ ] 碰撞判定、方向驗證、計分、食物放置等規則都在 Core，而非散落在 MonoBehaviour 的 `Update()` 中
- [ ] 視覺與 UI 邏輯不混入 Components 的遊戲邏輯

> 💡 **PM 視角：** 你不需要會寫每一行 C#，但你要能在審閱設計與程式碼時問一句：「這段邏輯能不能在不開 Unity 的情況下被測試？」如果不能，通常代表分層出了問題。

---

## 三、為 Core 層定義正確性屬性（Correctness Property）

正確性屬性是「在所有有效輸入下都必須恆成立」的規則。相較於只測幾個固定案例的單元測試，屬性測試會用大量隨機輸入去驗證規則，更容易抓出邊界 bug。

以下為貪食蛇 Core 層的 5 個關鍵正確性屬性：

| # | 屬性名稱 | 形式化陳述 | 受測目標（Core） |
|---|----------|------------|------------------|
| 1 | 方向變更不得 180° 反向 | 對所有方向 d，將方向設為 d 的反向時必須被拒絕 | `InputValidator` / `Direction.IsValidChange` |
| 2 | 邊界碰撞偵測正確 | 對所有座標 p，`CheckBoundaryCollision(p)` 為真 ⇔ p 落在 0..gridSize 範圍外 | `CollisionChecker.CheckBoundaryCollision` |
| 3 | 自身碰撞偵測正確 | 蛇頭下一格若等於任一身體節座標，必須回報碰撞 | `CollisionChecker.CheckSelfCollision` |
| 4 | 分數箝制於上限 | 對所有分數輸入，`ClampScore` 的輸出恆 ≤ 999999 且 ≥ 0 | `ScoreCalculator.ClampScore` |
| 5 | 食物放置合法 | 生成的食物座標永不落在蛇身上，且不與上一次位置相同 | `FoodPlacer.PlaceFood` |

---

## 四、撰寫並執行 Unity EditMode 屬性測試

Unity 內建 **Test Framework（UTF）**，可在不進入 Play Mode 的情況下對 Core 層執行 EditMode 測試。以下提供每個屬性可直接複製貼上的測試程式碼，每個測試以隨機輸入迭代至少 100 次。

> **前置設定：** 在 Unity 中開啟 `Window → General → Test Runner`，於 `EditMode` 分頁點擊 `Create EditMode Test Assembly Folder`，並在該 Assembly Definition 的 References 中加入你的遊戲 Core 組件。將以下測試檔放入該資料夾。

### 屬性 1：方向變更不得 180° 反向

複製以下 EditMode 測試程式碼：

```csharp
using NUnit.Framework;
using SnakeGame.Core;

public class DirectionPropertyTests
{
    static readonly Vector2Int[] Dirs =
    {
        Direction.Right, Direction.Left, Direction.Up, Direction.Down
    };

    [Test]
    public void ReverseDirectionChange_IsAlwaysRejected()
    {
        var rng = new System.Random(12345);
        for (int i = 0; i < 200; i++)
        {
            var current = Dirs[rng.Next(Dirs.Length)];
            var reverse = current * -1;
            // 任何時候都不得允許「直接反向」
            Assert.IsFalse(Direction.IsValidChange(current, reverse));
        }
    }

    [Test]
    public void NonReverseDirectionChange_IsAlwaysAllowed()
    {
        var rng = new System.Random(999);
        for (int i = 0; i < 200; i++)
        {
            var current = Dirs[rng.Next(Dirs.Length)];
            var next = Dirs[rng.Next(Dirs.Length)];
            if (next == current * -1) continue; // 跳過反向（屬性 1 已涵蓋）
            Assert.IsTrue(Direction.IsValidChange(current, next));
        }
    }
}
```

### 屬性 2 & 3：邊界與自身碰撞偵測

複製以下 EditMode 測試程式碼：

```csharp
using System.Collections.Generic;
using NUnit.Framework;
using SnakeGame.Core;

public class CollisionPropertyTests
{
    const int GridSize = 20;

    [Test]
    public void BoundaryCollision_TrueIffOutOfRange()
    {
        var rng = new System.Random(7);
        for (int i = 0; i < 300; i++)
        {
            int x = rng.Next(-5, GridSize + 5);
            int y = rng.Next(-5, GridSize + 5);
            var head = new Vector2Int(x, y);

            bool outOfRange = x < 0 || x >= GridSize || y < 0 || y >= GridSize;
            bool detected = CollisionChecker.CheckBoundaryCollision(head, GridSize);

            Assert.AreEqual(outOfRange, detected);
        }
    }

    [Test]
    public void SelfCollision_TrueWhenHeadHitsBody()
    {
        var rng = new System.Random(42);
        for (int i = 0; i < 200; i++)
        {
            var segments = new List<Vector2Int>();
            int length = rng.Next(3, 12);
            for (int s = 0; s < length; s++)
                segments.Add(new Vector2Int(s, 0)); // 直線蛇身，座標互不重複

            // 取一個確實存在於身體中的座標作為下一格頭部
            var collidingHead = segments[rng.Next(segments.Count)];
            Assert.IsTrue(CollisionChecker.CheckSelfCollision(collidingHead, segments, isGrowing: true));

            // 取一個確定不在身體上的座標
            var freeHead = new Vector2Int(0, 5);
            Assert.IsFalse(CollisionChecker.CheckSelfCollision(freeHead, segments, isGrowing: true));
        }
    }
}
```

### 屬性 4：分數箝制於上限

複製以下 EditMode 測試程式碼：

```csharp
using NUnit.Framework;
using SnakeGame.Core;

public class ScorePropertyTests
{
    const int MaxScore = 999999;

    [Test]
    public void ClampScore_AlwaysWithinBounds()
    {
        var rng = new System.Random(2024);
        for (int i = 0; i < 500; i++)
        {
            int raw = rng.Next(int.MinValue, int.MaxValue);
            int clamped = ScoreCalculator.ClampScore(raw);

            Assert.GreaterOrEqual(clamped, 0);
            Assert.LessOrEqual(clamped, MaxScore);
        }
    }
}
```

### 屬性 5：食物放置合法

複製以下 EditMode 測試程式碼：

```csharp
using System.Collections.Generic;
using NUnit.Framework;
using SnakeGame.Core;

public class FoodPlacerPropertyTests
{
    const int GridSize = 20;

    [Test]
    public void PlacedFood_NeverOnSnake_AndNotSameAsPrevious()
    {
        var rng = new System.Random(555);
        for (int i = 0; i < 200; i++)
        {
            var snake = new List<Vector2Int>();
            int length = rng.Next(3, 30);
            var occupied = new HashSet<Vector2Int>();
            while (occupied.Count < length)
            {
                var cell = new Vector2Int(rng.Next(GridSize), rng.Next(GridSize));
                occupied.Add(cell);
            }
            snake.AddRange(occupied);

            var placer = new FoodPlacer(GridSize, GridSize);
            var first = placer.PlaceFood(snake, rng);
            var second = placer.PlaceFood(snake, rng);

            // 食物不得落在蛇身上
            Assert.IsFalse(snake.Contains(first.Value));
            Assert.IsFalse(snake.Contains(second.Value));
            // 避免連續同位置（除非場上幾乎沒有空格）
            if (GridSize * GridSize - snake.Count > 1)
                Assert.AreNotEqual(first.Value, second.Value);
        }
    }
}
```

**預期結果：**

- 在 Test Runner 的 EditMode 分頁中，5 個測試類別全部顯示綠色通過（✅）
- 每個屬性測試以數百次隨機輸入驗證，無任何紅色失敗
- 若 Core 層邏輯有錯，對應屬性測試會以一個具體的隨機輸入失敗（即反例）

> ⚠️ 上述程式碼的方法簽名（如 `Direction.IsValidChange`、`CollisionChecker.CheckSelfCollision`、`FoodPlacer.PlaceFood`）以本工作坊的參考技術規格為準。若你的 Core 類別簽名不同，請請 Kiro 依你的實際 API 調整測試，或反過來請 Kiro 讓 Core API 對齊參考規格。

---

## 五、解讀屬性測試失敗的反例（Counterexample）

屬性測試失敗時，Test Runner 會顯示「哪一個輸入讓屬性不成立」。這個輸入就是反例，是定位 bug 最快的線索。

### 反例解讀步驟

1. **看失敗的測試名稱** → 對應到表格中的哪一個正確性屬性（例如 `BoundaryCollision_TrueIffOutOfRange`）
2. **看 Assert 失敗訊息** → 找出期望值與實際值的差異（expected vs actual）
3. **重建反例輸入** → 把失敗時的隨機座標 / 分數 / 蛇身狀態記下來
4. **定位 Core 方法** → 對照屬性的「受測目標」欄，直接檢查該 Core 類別 / 方法
5. **修正後重跑** → 修好邏輯後重新執行該測試，確認綠燈

### 常見反例與對應 bug

| 失敗屬性 | 典型反例 | 通常代表的 Core bug |
|----------|----------|---------------------|
| 邊界碰撞 | 座標 (20, 5) 未被判定為碰撞 | 邊界用了 `>` 而非 `>=`（off-by-one） |
| 自身碰撞 | 成長時尾巴座標未被檢查 | `isGrowing` 為真時錯誤地略過尾節 |
| 分數箝制 | 輸入 1000000 輸出 1000000 | 忘記套用 `Mathf.Min(score, MaxScore)` |
| 食物放置 | 連續兩次回傳相同座標 | 未排除「上一次食物位置」 |

### 將反例交給 Kiro 修復

複製以下指令貼入 Kiro IDE（依實際反例調整數值）：

```
我的 EditMode 屬性測試 BoundaryCollision_TrueIffOutOfRange 失敗了。反例是：座標 (20, 5)、gridSize = 20，期望偵測到邊界碰撞（true），但實際回傳 false。請檢查 CollisionChecker.CheckBoundaryCollision 的邊界判定條件，修正可能的 off-by-one 錯誤（應為 x >= gridSize 而非 x > gridSize），修好後請說明修改內容。
```

> 💡 **這就是品質的關鍵迴圈：** 定義屬性 → 隨機測試 → 取得反例 → 定位 Core → 修正 → 重跑綠燈。把它養成習慣，AI 產出的遊戲品質會明顯提升。

---

## 自我檢核清單

完成本模組後，請確認以下項目：

- [ ] 我理解分層架構的四層（Core / Components / Rendering / UI）與相依方向
- [ ] 我理解為何 Core 層不得相依 MonoBehaviour 是可測試性的關鍵
- [ ] 我能用判斷準則決定一段邏輯該歸入哪一層
- [ ] 我已為 Core 層定義至少 5 個正確性屬性
- [ ] 我已在 Unity Test Runner 的 EditMode 分頁建立並執行屬性測試
- [ ] 我看到 5 個屬性測試全部通過（綠燈）
- [ ] 我理解如何解讀屬性測試失敗的反例並定位 Core 層的 bug
- [ ] 我知道如何把反例交給 Kiro 進行修復

---

## 導航

[← 上一模組：使用 Kiro Spec 進行技術設計](04-spec-design.md) | [返回主目錄](../README.md) | [下一模組：使用 Kiro Spec 建立任務 →](05-spec-tasks.md)
