const { app, BrowserWindow, shell, Menu } = require('electron');
const HOME = 'https://txlab.io.vn/remote-phone';
function createWindow() {
  const win = new BrowserWindow({ width: 430, height: 900, autoHideMenuBar: true, title: 'TxRemote' });
  Menu.setApplicationMenu(null);
  win.loadURL(HOME);
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://txlab.io.vn/')) { win.loadURL(url); return { action: 'deny' }; }
    shell.openExternal(url); return { action: 'deny' };
  });
}
app.whenReady().then(() => {
  createWindow();
  try { require('electron-updater').autoUpdater.checkForUpdatesAndNotify(); } catch {}
});
app.on('window-all-closed', () => app.quit());
