# 模組 00：環境前置準備

[← 返回主目錄](../README.md)

> 📍 遊戲 PM 時間軸：**企劃發想（前置準備）**

| 預估時間 | 難度等級 | 前置模組 |
|----------|----------|----------|
| 30 分鐘  | 🟢 初級  | 無       |

## 學習目標

- 完成所有必要軟體的安裝與環境設定
- 理解各軟體之間的相依關係與安裝順序
- 能自行驗證每項軟體是否安裝成功
- 具備排除常見安裝問題的能力

---

## 安裝順序與相依關係

以下軟體請依照編號順序安裝，後續軟體可能依賴前面已安裝的軟體：

```
① Node.js 18+ → ② Unity Editor (LTS) → ③ Kiro IDE
```

**相依關係說明：**

| 軟體 | 相依於 | 說明 |
|------|--------|------|
| Node.js 18+ | 無 | MCP Server 運行環境，需最先安裝 |
| Unity Editor | 無 | 遊戲引擎，獨立安裝但建議在 Node.js 之後 |
| Kiro IDE | Node.js | Kiro Power 的 MCP 通訊需要 Node.js 運行環境 |

---

## 軟體 ①：Node.js 18+

Node.js 是 MCP Server 的運行環境，Kiro Power 透過 Node.js 與 Unity Editor 進行通訊。

### 下載連結

- 官方下載頁面：https://nodejs.org/

### 安裝步驟

#### Windows

1. 前往 https://nodejs.org/ 下載 **LTS** 版本（建議 18.x 或 20.x）的 Windows Installer（.msi）
2. 執行下載的 `.msi` 安裝檔
3. 安裝精靈中保持預設選項，點擊 **Next** 直到完成
4. 確認勾選「Automatically install the necessary tools」（自動安裝必要工具）
5. 點擊 **Install** 完成安裝
6. 安裝完成後**重新開啟終端機**（PowerShell 或 CMD）以載入環境變數

#### macOS

1. 前往 https://nodejs.org/ 下載 **LTS** 版本（建議 18.x 或 20.x）的 macOS Installer（.pkg）
2. 執行下載的 `.pkg` 安裝檔
3. 依照安裝精靈指示完成安裝
4. 安裝完成後**重新開啟終端機**（Terminal）以載入環境變數

**macOS 替代方案（使用 Homebrew）：**

```bash
brew install node@20
```

### 版本驗證

安裝完成後，開啟終端機執行以下指令確認版本：

```bash
node --version
```

預期輸出：`v18.x.x` 或更高版本（如 `v20.x.x`）

```bash
npm --version
```

預期輸出：`9.x.x` 或更高版本

---

## 軟體 ②：Unity Editor（LTS 版本）

Unity Editor 是本工作坊的遊戲開發引擎，建議安裝 **2022.3 LTS** 或 **6000.0 LTS** 版本。

### 下載連結

- Unity Hub 下載頁面：https://unity.com/download
- Unity LTS 版本列表：https://unity.com/releases/lts

### 安裝步驟

#### Windows 與 macOS 共通步驟

1. 前往 https://unity.com/download 下載並安裝 **Unity Hub**
2. 開啟 Unity Hub，登入或建立 Unity 帳號
3. 點擊左側 **Installs** 頁籤
4. 點擊右上角 **Install Editor** 按鈕
5. 選擇 **2022.3 LTS**（推薦）或 **6000.0 LTS** 版本
6. 在模組選擇畫面，確認勾選以下項目：
   - **Microsoft Visual Studio Community**（Windows）或 **Visual Studio for Mac**（macOS）— 若已有程式碼編輯器可跳過
   - 目標平台模組（依需求選擇，建議至少勾選當前作業系統的 Build Support）
7. 點擊 **Install** 開始安裝（約需 5-10 GB 磁碟空間）
8. 等待安裝完成

#### Windows 特別注意

- 安裝路徑建議使用預設路徑，避免中文或空格
- 若防火牆提示，請允許 Unity Hub 與 Unity Editor 的網路存取

#### macOS 特別注意

- 首次開啟 Unity Hub 時，macOS 可能提示「無法驗證開發者」，請至 **系統設定 → 隱私與安全性** 中允許開啟
- 確認已授予 Unity Hub 磁碟存取權限

### 版本驗證

開啟 Unity Hub，在 **Installs** 頁籤中確認已安裝的版本號。

或透過終端機驗證（需將 Unity 加入 PATH）：

**Windows（PowerShell）：**

```powershell
& "C:\Program Files\Unity\Hub\Editor\2022.3*\Editor\Unity.exe" -version
```

**macOS：**

```bash
/Applications/Unity/Hub/Editor/2022.3*/Unity.app/Contents/MacOS/Unity -version
```

預期輸出：`2022.3.x` 或 `6000.0.x`

> 💡 **提示：** 若上述指令因路徑差異無法執行，直接在 Unity Hub 的 Installs 頁面確認版本號即可。

---

## 軟體 ③：Kiro IDE

Kiro IDE 是整合 AI 輔助開發的 IDE，提供 Spec 驅動開發與 Kiro Power 擴充功能。

### 下載連結

- 官方下載頁面：https://kiro.dev/

### 安裝步驟

#### Windows

1. 前往 https://kiro.dev/ 下載最新版本的 Windows 安裝檔
2. 執行下載的安裝檔
3. 依照安裝精靈指示完成安裝
4. 安裝完成後啟動 Kiro IDE
5. 依照首次啟動引導完成帳號登入與基本設定

#### macOS

1. 前往 https://kiro.dev/ 下載最新版本的 macOS 安裝檔（.dmg）
2. 開啟 `.dmg` 檔案，將 Kiro 拖曳至 **Applications** 資料夾
3. 首次開啟時，macOS 可能提示「無法驗證開發者」，請至 **系統設定 → 隱私與安全性** 中允許開啟
4. 啟動 Kiro IDE
5. 依照首次啟動引導完成帳號登入與基本設定

### 版本驗證

開啟 Kiro IDE 後，透過選單確認版本：

- **Windows / macOS：** 點擊選單 **Help → About** 或 **Kiro → About Kiro** 查看版本號

確認已安裝最新版本即可。

---

## 安裝差異總覽（Windows vs macOS）

| 項目 | Windows | macOS |
|------|---------|-------|
| Node.js 安裝方式 | .msi 安裝檔 | .pkg 安裝檔 或 Homebrew |
| Unity Hub 安全性提示 | 防火牆允許 | 系統設定 → 隱私與安全性 允許 |
| Unity 安裝路徑 | `C:\Program Files\Unity\Hub\Editor\` | `/Applications/Unity/Hub/Editor/` |
| Kiro IDE 安裝方式 | 執行安裝檔 | 拖曳至 Applications |
| 終端機 | PowerShell 或 CMD | Terminal |
| 環境變數生效 | 重新開啟 PowerShell | 重新開啟 Terminal |

---

## 故障排除

<details>
<summary>❓ Node.js 安裝後執行 <code>node --version</code> 顯示「不是內部或外部命令」或「command not found」</summary>

**問題描述：** 安裝 Node.js 後，在終端機輸入 `node --version` 無法辨識指令。

**原因：** 環境變數（PATH）尚未更新，終端機找不到 Node.js 執行檔。

**解決方案：**

1. **Windows：** 關閉所有 PowerShell / CMD 視窗，重新開啟一個新的終端機視窗再試一次
2. **macOS：** 關閉 Terminal 並重新開啟，或執行以下指令重新載入設定：

```bash
source ~/.zshrc
```

3. 若仍無法解決，確認 Node.js 安裝路徑是否已加入系統 PATH：
   - **Windows：** 搜尋「環境變數」→ 編輯系統環境變數 → Path 中確認包含 `C:\Program Files\nodejs\`
   - **macOS：** 確認 `~/.zshrc` 或 `~/.bash_profile` 中包含 Node.js 路徑

</details>

<details>
<summary>❓ Unity Hub 安裝 Editor 時下載速度極慢或失敗</summary>

**問題描述：** 在 Unity Hub 中安裝 Editor 版本時，下載進度極慢或中途失敗。

**原因：** 網路連線不穩定、Unity 伺服器繁忙、或防火牆/代理阻擋下載。

**解決方案：**

1. 確認網路連線穩定，建議使用有線網路
2. 嘗試在網路較不繁忙的時段重新下載
3. 若使用公司網路，確認防火牆未阻擋以下網域：
   - `download.unity3d.com`
   - `public-cdn.cloud.unity3d.com`
4. 在 Unity Hub 中取消安裝後重新嘗試
5. **Windows：** 暫時關閉防毒軟體的即時掃描功能
6. **macOS：** 確認已授予 Unity Hub 完整磁碟存取權限（系統設定 → 隱私與安全性 → 完整磁碟取用權限）

</details>

<details>
<summary>❓ Kiro IDE 無法啟動或啟動後閃退</summary>

**問題描述：** 安裝 Kiro IDE 後無法正常啟動，或啟動後立即關閉。

**原因：** 可能是系統權限不足、相依元件缺失、或與其他軟體衝突。

**解決方案：**

1. **Windows：**
   - 以系統管理員身分執行 Kiro IDE（右鍵 → 以系統管理員身分執行）
   - 確認已安裝最新的 Visual C++ Redistributable
   - 嘗試刪除設定快取資料夾後重新啟動：
     ```powershell
     Remove-Item -Recurse -Force "$env:APPDATA\Kiro"
     ```

2. **macOS：**
   - 確認已在「系統設定 → 隱私與安全性」中允許 Kiro 執行
   - 嘗試刪除設定快取資料夾後重新啟動：
     ```bash
     rm -rf ~/Library/Application\ Support/Kiro
     ```

3. 確認 Node.js 已正確安裝（Kiro 的部分功能依賴 Node.js）
4. 前往 https://kiro.dev/ 重新下載最新版本安裝

</details>

<details>
<summary>❓ macOS 提示「無法打開 App，因為無法驗證開發者」</summary>

**問題描述：** 在 macOS 上首次開啟 Unity Hub 或 Kiro IDE 時，系統阻止應用程式開啟。

**原因：** macOS Gatekeeper 安全機制阻擋未經 Apple 公證的應用程式。

**解決方案：**

1. 開啟 **系統設定**（System Settings）
2. 前往 **隱私與安全性**（Privacy & Security）
3. 向下捲動找到安全性區塊，會看到被阻擋的應用程式提示
4. 點擊 **仍要打開**（Open Anyway）
5. 在彈出的確認對話框中點擊 **打開**

或使用終端機指令移除隔離屬性：

```bash
xattr -d com.apple.quarantine /Applications/Kiro.app
```

</details>

---

## 自我檢核清單

完成以上所有安裝步驟後，請逐項確認：

- [ ] **Node.js 18+** 已安裝且版本正確
  - 驗證方式：
    ```bash
    node --version
    ```
  - 預期結果：`v18.x.x` 或更高版本

- [ ] **npm** 已隨 Node.js 一同安裝
  - 驗證方式：
    ```bash
    npm --version
    ```
  - 預期結果：`9.x.x` 或更高版本

- [ ] **Unity Hub** 已安裝並可正常開啟

- [ ] **Unity Editor 2022.3 LTS** 或 **6000.0 LTS** 已透過 Unity Hub 安裝完成
  - 驗證方式：開啟 Unity Hub → Installs 頁籤確認版本號

- [ ] **Kiro IDE** 已安裝並可正常啟動
  - 驗證方式：開啟 Kiro IDE → Help → About 確認版本號

- [ ] 所有軟體皆可正常啟動，無錯誤訊息

---

## 導航

| [返回主目錄](../README.md) | [下一模組 → Kiro Power 安裝與 MCP 連線](01-kiro-power-setup.md) |
