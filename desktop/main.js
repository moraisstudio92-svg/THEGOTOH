// THE GOTOH para Mac e Windows: uma faixa sempre visível que carrega o jogo da internet (e a última cópia salva, sem internet)
const { app, BrowserWindow, Menu, Tray, ipcMain, nativeImage, screen, shell } = require('electron');
const path = require('path'), fs = require('fs');
const URL0 = process.env.GOTOH_URL || 'https://moraisstudio92-svg.github.io/THEGOTOH/', ORIGIN = new URL(URL0).origin;
const ALT = { fininha: ['Fininha', 90], pequena: ['Pequena', 120], media: ['Média', 160], grande: ['Grande', 220], gigante: ['Gigante', 300] };
const LARG = { inteira: ['Tela inteira', 1], tres: ['Três quartos', .75], metade: ['Metade da tela', .5], compacta: ['Compacta', 0] };
const LADO = { esq: 'Esquerda', meio: 'Centro', dir: 'Direita' };
if (!app.requestSingleInstanceLock()) app.quit();
app.commandLine.appendSwitch('disable-background-timer-throttling');
app.commandLine.appendSwitch('disable-renderer-backgrounding');

const file = () => path.join(app.getPath('userData'), 'barra.json');
let cfg = { alt: 'media', larg: 'inteira', lado: 'meio', topo: false, frente: true, tela: 0 }, win, tray, mode = 'full', st = { cen: true, abuy: true, som: false, cam: 0 }, full = null;
const store = () => { try { fs.writeFileSync(file(), JSON.stringify(cfg)); } catch {} };
const disp = () => screen.getAllDisplays().find(d => d.id === cfg.tela) || screen.getPrimaryDisplay();

function place() {
  if (!win) return;
  const a = disp().workArea;
  if (mode === 'bar') {
    const h = Math.min(ALT[cfg.alt][1], a.height), f = LARG[cfg.larg][1], w = f ? Math.round(a.width * f) : Math.min(540, a.width);
    const x = a.x + (cfg.lado === 'esq' ? 0 : cfg.lado === 'dir' ? a.width - w : Math.round((a.width - w) / 2));
    win.setBounds({ x, y: cfg.topo ? a.y : a.y + a.height - h, width: w, height: h });
  } else {
    const h = Math.min(860, a.height - 20), w = 430;
    win.setBounds(full || { x: a.x + a.width - w - 20, y: a.y + a.height - h - 10, width: w, height: h });
  }
  win.setAlwaysOnTop(mode === 'bar' && cfg.frente, 'floating');
  win.setIgnoreMouseEvents(false);
}
const set = (k, v) => { cfg[k] = v; store(); mode = 'bar'; send('barra'); place(); win.showInactive(); };
const send = a => win && win.webContents.send('opt', a);

function items() {
  const rad = (o, k, n = v => v[0]) => Object.keys(o).map(i => ({ label: n(o[i]), type: 'radio', checked: cfg[k] === i, click: () => set(k, i) }));
  const ds = screen.getAllDisplays();
  return [
    { label: 'Abrir o jogo completo', click: () => { send('abrir'); win.show(); } },
    { label: 'Virar barra', click: () => { send('barra'); win.showInactive(); } },
    { type: 'separator' },
    { label: 'Altura da barra', submenu: rad(ALT, 'alt') },
    { label: 'Largura da barra', submenu: rad(LARG, 'larg') },
    { label: 'Lado', submenu: rad(LADO, 'lado', v => v) },
    { label: 'Posição', submenu: [['Embaixo', false], ['Em cima', true]].map(([l, v]) => ({ label: l, type: 'radio', checked: cfg.topo === v, click: () => set('topo', v) })) },
    ...(ds.length > 1 ? [{ label: 'Tela', submenu: ds.map((d, i) => ({ label: `Tela ${i + 1}`, type: 'radio', checked: disp().id === d.id, click: () => set('tela', d.id) })) }] : []),
    { label: 'Trocar câmera', click: () => send('cam') },
    { type: 'separator' },
    { label: 'Mostrar cenário', type: 'checkbox', checked: st.cen, click: () => send('cen') },
    { label: 'Melhorar o herói sozinho', type: 'checkbox', checked: st.abuy, click: () => send('abuy') },
    { label: 'Som', type: 'checkbox', checked: st.som, click: () => send('som') },
    { label: 'Sempre na frente', type: 'checkbox', checked: cfg.frente, click: () => set('frente', !cfg.frente) },
    { label: 'Abrir junto com o computador', type: 'checkbox', checked: app.getLoginItemSettings().openAtLogin, click: i => app.setLoginItemSettings({ openAtLogin: i.checked }) },
    { type: 'separator' },
    { label: win && win.isVisible() ? 'Esconder' : 'Mostrar', click: toggle },
    { label: 'Sair', click: () => app.quit() }
  ];
}
const toggle = () => win.isVisible() ? win.hide() : win.showInactive();

function create() {
  win = new BrowserWindow({
    width: 430, height: 800, show: false, frame: false, transparent: true, hasShadow: false, resizable: false, maximizable: false, fullscreenable: false,
    backgroundColor: '#00000000', title: 'The Gotoh', icon: path.join(__dirname, 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, nodeIntegration: false, backgroundThrottling: false, autoplayPolicy: 'no-user-gesture-required' }
  });
  win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: false });
  const wc = win.webContents, own = u => { try { return new URL(u).origin === ORIGIN; } catch { return false; } };
  wc.setWindowOpenHandler(({ url }) => { if (/^https:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  wc.on('will-navigate', (e, u) => { if (!own(u)) e.preventDefault(); });
  wc.session.setPermissionRequestHandler((_, p, ok) => ok(p === 'persistent-storage'));
  let t;
  wc.on('did-fail-load', (_, code, d, u, main) => { if (!main || code === -3) return; win.loadFile('offline.html'); place(); win.show(); clearTimeout(t); t = setTimeout(() => win.loadURL(URL0), 10000); });
  win.on('moved', () => { if (mode === 'full') full = win.getBounds(); });
  win.loadURL(URL0);
}

const mine = e => win && e.sender === win.webContents && e.senderFrame && e.senderFrame.origin === ORIGIN;
ipcMain.on('mode', (e, m) => { if (!mine(e)) return; mode = m === 'bar' ? 'bar' : 'full'; place(); mode === 'bar' ? win.showInactive() : win.show(); });
ipcMain.on('menu', (e, s) => { if (!mine(e)) return; st = s; Menu.buildFromTemplate(items()).popup({ window: win }); });
ipcMain.on('through', (e, v) => { if (mine(e)) win.setIgnoreMouseEvents(v && mode === 'bar', { forward: true }); });
ipcMain.on('hide', e => { if (mine(e)) win.hide(); });

app.on('second-instance', () => win && win.show());
app.on('activate', () => win && win.show());
app.on('window-all-closed', () => app.quit());
app.whenReady().then(() => {
  try { cfg = { ...cfg, ...JSON.parse(fs.readFileSync(file(), 'utf8')) }; } catch {}
  if (!ALT[cfg.alt]) cfg.alt = 'media'; if (!LARG[cfg.larg]) cfg.larg = 'inteira'; if (!LADO[cfg.lado]) cfg.lado = 'meio';
  if (process.platform === 'darwin') Menu.setApplicationMenu(Menu.buildFromTemplate([{ label: 'The Gotoh', submenu: [{ label: 'Mostrar ou esconder', accelerator: 'Cmd+Shift+G', click: toggle }, { type: 'separator' }, { label: 'Sair', accelerator: 'Cmd+Q', click: () => app.quit() }] }]));
  else Menu.setApplicationMenu(null);
  create();
  tray = new Tray(nativeImage.createFromPath(path.join(__dirname, 'icon.png')).resize({ width: 18, height: 18 }));
  tray.setToolTip('The Gotoh');
  tray.on(process.platform === 'darwin' ? 'click' : 'right-click', () => tray.popUpContextMenu(Menu.buildFromTemplate(items())));
  if (process.platform !== 'darwin') tray.on('click', toggle);
  for (const e of ['display-metrics-changed', 'display-added', 'display-removed']) screen.on(e, place);
});
