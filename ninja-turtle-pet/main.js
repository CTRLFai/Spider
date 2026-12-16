const { app, BrowserWindow, ipcMain, screen, Menu } = require('electron');

const SIZE = 160;
let win, ground, fallTimer;

function bounds() { return screen.getPrimaryDisplay().workArea; }

function createWindow() {
  const wa = bounds();
  ground = wa.y + wa.height - SIZE;
  win = new BrowserWindow({
    width: SIZE, height: SIZE,
    x: Math.round(wa.x + wa.width / 2), y: ground,
    transparent: true, frame: false, resizable: false, hasShadow: false,
    alwaysOnTop: true, skipTaskbar: true, focusable: false,
    webPreferences: { preload: require('path').join(__dirname, 'preload.js') }
  });
  win.setAlwaysOnTop(true, 'screen-saver');
  win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  win.loadFile('index.html');
}

const clampX = (x) => { const wa = bounds(); return Math.max(wa.x, Math.min(wa.x + wa.width - SIZE, x)); };

ipcMain.on('walk', (_e, dx) => {
  const [x, y] = win.getPosition();
  const nx = clampX(x + dx);
  win.setPosition(nx, y);
  if (nx !== x + dx) win.webContents.send('edge');
});

ipcMain.on('drag', (_e, { x, y }) => {
  clearInterval(fallTimer);
  win.setPosition(Math.round(clampX(x)), Math.round(y));
});

ipcMain.on('drop', () => {
  let v = 0;
  clearInterval(fallTimer);
  fallTimer = setInterval(() => {
    const [x, y] = win.getPosition();
    ground = bounds().y + bounds().height - SIZE;
    v += 2;
    const ny = Math.min(ground, y + v);
    win.setPosition(x, Math.round(ny));
    if (ny >= ground) { clearInterval(fallTimer); win.webContents.send('landed'); }
  }, 16);
});

ipcMain.on('menu', () => {
  const send = (c) => () => win.webContents.send('command', c);
  Menu.buildFromTemplate([
    { label: 'Kick!', click: send('kick') },
    { label: 'Spin', click: send('spin') },
    { label: 'Give pizza 🍕', click: send('pizza') },
    { label: 'Nap', click: send('sleep') },
    { type: 'separator' },
    { label: 'Quit', click: () => app.quit() }
  ]).popup({ window: win });
});

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
