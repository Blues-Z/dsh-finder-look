(function () {
  /* 单个页面可能两次执行本脚本（启动脚本 + 组合批次），
     所以全部逻辑收在闭包里，由加载器负责去重。 */
  const PACKAGE = 'dsh-finder-look';
  const STYLE_ATTR = 'data-dsh-finder-look-style';

  /* 原则：所有改动都限定在「侧边栏列 / 内容列 / 指定按钮」自身，不覆盖全局 token，
     避免其它元素跟着变色。磨砂质感来自 DSH 主窗口原生 vibrancy，不用 CSS 假造。 */

  const CSS = `
/* ===== 1. 内容区：只在中心列内局部改 token，不动 body/其它面板 ===== */
html[data-platform='darwin'] body div[class*="_centerCol"] {
  --dsw-alias-bg-base: #202128;
  --dsw-specific-input-major: #202128;
  background: #202128;
}

/* ===== 2. 左侧栏：只改侧栏列自身的材质 token（原生 vibrancy 照常透出） ===== */
/* 深色：访达侧栏底色 #1D2230，70% 不透明叠在原生玻璃上，保留 DSH 原版 wash 渐变 */
html[data-platform='darwin'] body[data-ds-dark-theme] div[class*="_sidebarCol"] {
  --dsw-specific-sidebar-fill: #1D2230;
  --dsw-specific-sidebar-tint: color-mix(in srgb, #1D2230 70%, transparent);
}
/* 浅色 */
html[data-platform='darwin'] body:not([data-ds-dark-theme]) div[class*="_sidebarCol"] {
  --dsw-specific-sidebar-fill: #ECECEE;
  --dsw-specific-sidebar-tint: color-mix(in srgb, #ECECEE 55%, transparent);
}

/* ===== 3. 侧栏「展开 / 收纳」按钮 =====
   与插件/技能等行同款：左图标右文字、同排垂直居中、蓝色图标、无层级缩进。
   展开态：展开图标 + 「展开」；收纳态：收纳图标 + 「收纳」，面板列表隐藏，
   工作区（标题+工具行）随之上移；工作区以下（会话列表）位置不动。
   order:-1 必须 !important：dsh-panel-control 每次整理侧栏都会把「非它管理」的
   列表子项写成 style.order=8500（见其 client.js 的 ORDER_UNMANAGED_TAIL），
   行内 style 只有普通优先级，会被这段 !important 盖住；否则按钮被顶到列表底部。 */
html[data-platform='darwin'] body div[class*="_sidebarCol"] [data-dsui-nav-toggle] {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: var(--dsh-sidebar-label-gap, 10px);
  order: -1 !important;
  box-sizing: border-box;
  min-height: 32px;
  margin: 0 0 2px;
  padding: 5px calc(var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 0px));
  border-inline: var(--dsh-sidebar-paint-inset, 0px) solid transparent;
  border-radius: var(--dsw-radius-md);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
}
html[data-platform='darwin'] body div[class*="_sidebarCol"] [data-dsui-nav-toggle]:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
html[data-platform='darwin'] body div[class*="_sidebarCol"] [data-dsui-nav-toggle] .dsui-nav-toggle-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  color: var(--dsui-blue);
}
html[data-platform='darwin'] body div[class*="_sidebarCol"] [data-dsui-nav-toggle] .dsui-nav-toggle-icon svg {
  display: block;
}
html[data-platform='darwin'] body div[class*="_sidebarCol"] [data-dsui-nav-toggle] .dsui-nav-toggle-label {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
html[data-platform='darwin'] body div[class*="_sidebarCol"][data-dsui-nav-collapsed] [class*="_panelList"] > *:not([data-dsui-nav-toggle]) {
  display: none !important;
}
/* ===== 4. 访达蓝：只命中明确点名的元素 ===== */
html[data-platform='darwin'] body {
  --dsui-blue: #0A84FF;
}

/* 侧栏面板图标（插件/技能/存储/清理/管理/回收站/更多） */
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_panelGlyph"],
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_panelGlyph"] svg,
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_panelIcon"] svg {
  color: var(--dsui-blue) !important;
}

/* 工作区标题栏工具：搜索 / 筛选 / 新建 */
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_headerActions"] svg,
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_searchButton"] svg,
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_search"] svg {
  color: var(--dsui-blue) !important;
}

/* 新会话按钮图标 */
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_newSession"] svg,
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_newSessionRow"] svg {
  color: var(--dsui-blue) !important;
}

/* 工作区文件夹图标、展开/收起三角（含 hover） */
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_projectRow"] svg,
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_folder"] svg,
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_folderActive"],
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_arrow"],
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_arrowOpen"],
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_arrow"] svg,
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_arrowOpen"] svg,
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_projectRow"]:hover svg,
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_projectRow"]:hover [class*="_arrow"] {
  color: var(--dsui-blue) !important;
}

/* 会话行左侧「运行中」圆圈（StateDot 的 spinner 环） */
/* 只改颜色，保留 spinner 自带的半透明轨道与两段弧线（靠 border-color 透明边形成缺口/渐变感） */
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_spinner"] {
  color: var(--dsui-blue) !important;
}

/* 会话行左侧状态圆圈（idle/done 等实心点） */
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_dot"],
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_dot"] svg {
  color: var(--dsui-blue) !important;
  border-color: var(--dsui-blue) !important;
}

/* 输入卡右侧发送按钮（只命中输入卡内的 primary 按钮） */
html[data-platform='darwin'] body [class*="_card"] button[class*="_primary"] {
  background: var(--dsui-blue) !important;
  color: #FFFFFF !important;
}
html[data-platform='darwin'] body [class*="_card"] button[class*="_primary"]:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsui-blue) 86%, white) !important;
}

/* 内容区页签激活色（只命中激活页签） */
html[data-platform='darwin'] body [class*="_viewTabs"] [class*="_tabActive"] {
  color: var(--dsui-blue) !important;
}
html[data-platform='darwin'] body [class*="_viewTabs"] [class*="_tabActive"]::after {
  background: var(--dsui-blue) !important;
}

/* ===== 5. 侧栏品牌标识：整块统一为终端纯文本字的单一颜色 =====
   仅命中侧栏 logo 区的品牌标识自身，不改全局 token，也不影响侧栏其它文字、图标或终端。
   色值取自 macOS「终端」App 当前默认描述文件 One Dark Two 的「文本」颜色：
   TextColor = NSColor calibrated RGB (0.9988147616, 0.8960694671, 0.7364359498) = #FFE4BC。
   该色值写死在本区域独立变量里，与 DSH 主题的其它 token 完全解耦。
   鲸鱼标、deepseek 字标、HARNESS 字标全部用同一个颜色：去掉 HARNESS 的反白底色块，
   并覆盖其反色字路径，避免同一个 logo 里出现第二种颜色。 */
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_logoRow"] [class*="_brandIdentity"] {
  --dsui-logo-text: #FFE4BC;
  color: var(--dsui-logo-text) !important;
}
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_logoRow"] [class*="_brandIdentity"] svg path {
  fill: var(--dsui-logo-text) !important;
}
html[data-platform='darwin'] body div[class*="_sidebarCol"] [class*="_logoRow"] [class*="_brandIdentity"] svg > rect {
  fill: none !important;
}

/* ===== 6. 回显行分组着色：每行一组，按内容固定着色 =====
   目标：[data-chat-flow] 中每条 [data-disclosure-row]（思考/运行命令/读取图片/编辑/工具调用等）。
   图标 + 类型文字 + · + 正文 + 子元素同色；8 个色槽 = 7 个粉彩（红绿黄蓝紫青灰）
   + 1 个原始色（DSH 原生回显行文字色 --dsw-alias-label-tertiary：深色 #ADB2B8 / 浅色 #81858C）。
   相邻两行不同色：按文档顺序取色，与相邻行撞色时顺延到下一个色槽。 */
html[data-platform='darwin'] body {
  --dsui-echo-0: #d47e83;
  --dsui-echo-1: #a1c281;
  --dsui-echo-2: #e4c88e;
  --dsui-echo-3: #82b7ef;
  --dsui-echo-4: #bf8ed5;
  --dsui-echo-5: #78b8c4;
  --dsui-echo-6: #e6e6e6;
  --dsui-echo-7: var(--dsw-alias-label-tertiary);
}
html[data-platform='darwin'] body [data-chat-flow] [data-dsui-echo="0"] { color: var(--dsui-echo-0) !important; }
html[data-platform='darwin'] body [data-chat-flow] [data-dsui-echo="1"] { color: var(--dsui-echo-1) !important; }
html[data-platform='darwin'] body [data-chat-flow] [data-dsui-echo="2"] { color: var(--dsui-echo-2) !important; }
html[data-platform='darwin'] body [data-chat-flow] [data-dsui-echo="3"] { color: var(--dsui-echo-3) !important; }
html[data-platform='darwin'] body [data-chat-flow] [data-dsui-echo="4"] { color: var(--dsui-echo-4) !important; }
html[data-platform='darwin'] body [data-chat-flow] [data-dsui-echo="5"] { color: var(--dsui-echo-5) !important; }
html[data-platform='darwin'] body [data-chat-flow] [data-dsui-echo="6"] { color: var(--dsui-echo-6) !important; }
html[data-platform='darwin'] body [data-chat-flow] [data-dsui-echo="7"] { color: var(--dsui-echo-7) !important; }
/* 展开根也带 data-dsui-echo（JS 同步写入），其下所有后代统一继承同一颜色 */
html[data-platform='darwin'] body [data-chat-flow] [data-dsui-echo] * { color: inherit !important; }
html[data-platform='darwin'] body [data-chat-flow] [data-dsui-echo] [class*="separator"] { background-color: currentColor !important; }

`;

  window.__ModuleLoader__.load({
    id: PACKAGE,
    factory() {
      return {
        inject: [],
        apply(ctx) {
          for (const stale of Array.from(document.querySelectorAll('style[' + STYLE_ATTR + ']'))) stale.remove();
          const style = document.createElement('style');
          style.setAttribute(STYLE_ATTR, '');
          style.textContent = CSS;
          const attach = () => {
            if (document.head !== null) document.head.appendChild(style);
          };
          attach();
          if (style.parentNode === null) document.addEventListener('DOMContentLoaded', attach, { once: true });

          /* 侧栏「展开 / 收纳」按钮：插在面板列表上方，独立自绘，不改 DSH 组件 */
          const ICON_UNFOLD = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke-width="1.2"><path vector-effect="non-scaling-stroke" d="M12.3994 13.5986H2.04956C1.49728 13.5986 1.04956 13.1509 1.04956 12.5986V3.40137C1.04956 2.84908 1.49728 2.40137 2.04956 2.40137H4.76632C5.01016 2.40137 5.24561 2.49046 5.42836 2.6519L6.94088 3.98799C7.12364 4.14943 7.35908 4.23852 7.60293 4.23852H12.3994C12.9517 4.23852 13.3994 4.68624 13.3994 5.23852V7.16991" stroke="currentColor"></path><path vector-effect="non-scaling-stroke" d="M2.55911 7.93683C2.67584 7.49906 3.07229 7.19446 3.52536 7.19446H13.6491C14.3061 7.19446 14.7846 7.81725 14.6153 8.45209L13.4411 12.856C13.3244 13.2938 12.9279 13.5984 12.4748 13.5984H2.35113C1.69411 13.5984 1.21562 12.9756 1.38489 12.3407L2.55911 7.93683Z" stroke="currentColor"></path></svg>'
          const ICON_FOLD = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke-width="1.2"><path vector-effect="non-scaling-stroke" d="M1.50439 3.11059C1.50439 2.55831 1.95211 2.1106 2.50439 2.1106H5.43389C5.67773 2.1106 5.91318 2.19969 6.09593 2.36113L7.71649 3.79265C7.89924 3.95409 8.1347 4.04319 8.3785 4.04319H13.4958C14.0481 4.04319 14.4958 4.4909 14.4958 5.04319V12.8894C14.4958 13.4417 14.0481 13.8894 13.4958 13.8894H2.50439C1.95211 13.8894 1.50439 13.4417 1.50439 12.8894V4.04319V3.11059Z" stroke="currentColor"></path><path vector-effect="non-scaling-stroke" d="M3.63501 7.66614H12.3647" stroke="currentColor"></path></svg>'
          const STORE_KEY = 'dsui-nav-collapsed';
          let navCollapsed = false;
          try { navCollapsed = window.localStorage.getItem(STORE_KEY) === '1'; } catch { /* ignore */ }

          const paintToggle = (sidebar, button) => {
            if (!button || !sidebar) return;
            const label = button.querySelector('.dsui-nav-toggle-label');
            const icon = button.querySelector('.dsui-nav-toggle-icon');
            if (label) label.textContent = navCollapsed ? '收纳' : '展开';
            if (icon) icon.innerHTML = navCollapsed ? ICON_FOLD : ICON_UNFOLD;
            button.setAttribute('aria-expanded', String(!navCollapsed));
            if (navCollapsed) sidebar.setAttribute('data-dsui-nav-collapsed', '');
            else sidebar.removeAttribute('data-dsui-nav-collapsed');
          };

          const makeToggle = () => {
            const button = document.createElement('div');
            button.setAttribute('data-dsui-nav-toggle', '');
            button.setAttribute('role', 'button');
            button.tabIndex = 0;
            const icon = document.createElement('span');
            icon.className = 'dsui-nav-toggle-icon';
            const label = document.createElement('span');
            label.className = 'dsui-nav-toggle-label';
            button.appendChild(icon);
            button.appendChild(label);
            button.addEventListener('click', () => {
              navCollapsed = !navCollapsed;
              try { window.localStorage.setItem(STORE_KEY, navCollapsed ? '1' : '0'); } catch { /* ignore */ }
              const sidebar = button.closest('div[class*="_sidebarCol"]');
              paintToggle(sidebar, button);
            });
            button.addEventListener('keydown', (event) => {
              if (event.key !== 'Enter' && event.key !== ' ') return;
              event.preventDefault();
              button.click();
            });
            return button;
          };

          const ensureToggle = () => {
            const sidebar = document.querySelector('div[class*="_sidebarCol"]');
            if (sidebar === null) return;
            const list = sidebar.querySelector('[class*="_panelList"]');
            if (list === null) return;
            let button = list.querySelector('[data-dsui-nav-toggle]');
            if (button === null) {
              button = makeToggle();
              list.insertBefore(button, list.firstElementChild);
            } else if (list.firstElementChild !== button) {
              /* 按钮永远是列表首行；它下面的每一行都是它的子项（收纳时一起隐藏，
                 但不做视觉缩进）。宿主重渲染把新行插到它前面时，这里夺回首位。 */
              list.insertBefore(button, list.firstElementChild);
            }
            paintToggle(sidebar, button);
          };

          const TOGGLE_RETRY_MS = 500;
          const retryTimer = setInterval(() => { try { ensureToggle(); } catch { /* ignore */ } }, TOGGLE_RETRY_MS);
          let toggleFrame = 0;
          const scheduleToggle = () => {
            if (toggleFrame !== 0) return;
            toggleFrame = requestAnimationFrame(() => {
              toggleFrame = 0;
              ensureToggle();
            });
          };
          const toggleObserver = new MutationObserver(scheduleToggle);
          toggleObserver.observe(document.documentElement, { childList: true, subtree: true });
          ensureToggle();

          const echoHash = (text) => {
            let hash = 2166136261;
            for (let index = 0; index < text.length; index += 1) {
              hash ^= text.charCodeAt(index);
              hash = Math.imul(hash, 16777619);
            }
            return hash >>> 0;
          };
          /* 顶层回显行按文档顺序排列；相邻两行颜色必须不同：
             先按内容哈希取色槽，若与上一行/下一行撞色就顺延到下一个色槽。
             已定色的行保持不变（sticky），所以滚动、增量渲染、刷新后颜色都稳定。 */
          const ECHO_SLOTS = 8;
          const ECHO_SELECTOR = '[data-chat-flow] [data-disclosure-row]';
          const isTopLevelEchoRow = (row) => row.parentElement === null || row.parentElement.closest('[data-disclosure-row]') === null;
          const slotOf = (row) => {
            if (row === undefined) return -1;
            const value = row.getAttribute('data-dsui-echo');
            if (value === null) return -1;
            const n = Number(value);
            return Number.isInteger(n) && n >= 0 && n < ECHO_SLOTS ? n : -1;
          };
          const decorateEchoRows = () => {
            const rows = Array.from(document.querySelectorAll(ECHO_SELECTOR)).filter(isTopLevelEchoRow);
            for (let i = 0; i < rows.length; i += 1) {
              const row = rows[i];
              const text = (row.textContent || '').trim();
              if (text === '') continue;
              let slot = slotOf(row);
              if (slot < 0) slot = echoHash(text.slice(0, 300)) % ECHO_SLOTS;
              const prev = slotOf(rows[i - 1]);
              const next = slotOf(rows[i + 1]);
              let guard = 0;
              while ((slot === prev || slot === next) && guard < ECHO_SLOTS) {
                slot = (slot + 1) % ECHO_SLOTS;
                guard += 1;
              }
              const color = String(slot);
              if (row.getAttribute('data-dsui-echo') !== color) row.setAttribute('data-dsui-echo', color);
              const host = row.closest('[data-open]');
              if (host !== null && host.getAttribute('data-dsui-echo') !== color) {
                host.setAttribute('data-dsui-echo', color);
              }
            }
          };
          let echoFrame = 0;
          const scheduleEcho = () => {
            if (echoFrame !== 0) return;
            echoFrame = requestAnimationFrame(() => { echoFrame = 0; decorateEchoRows(); });
          };
          const echoObserver = new MutationObserver(scheduleEcho);
          echoObserver.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-open'] });
          const echoTimer = setInterval(decorateEchoRows, 1000);
          decorateEchoRows();

          ctx.effect(
            () => () => {
              toggleObserver.disconnect();
              if (toggleFrame !== 0) cancelAnimationFrame(toggleFrame);
              clearInterval(echoTimer);
              echoObserver.disconnect();
              if (echoFrame !== 0) cancelAnimationFrame(echoFrame);
              document.querySelectorAll('[data-dsui-echo]').forEach((node) => node.removeAttribute('data-dsui-echo'));
              clearInterval(retryTimer);
              document.querySelectorAll('[data-dsui-nav-toggle]').forEach((node) => node.remove());
              document.querySelectorAll('[data-dsui-nav-collapsed]').forEach((node) => node.removeAttribute('data-dsui-nav-collapsed'));
              document.removeEventListener('DOMContentLoaded', attach);
              style.remove();
            },
            `${PACKAGE}: styles`,
          );
        },
      };
    },
  });
})();
