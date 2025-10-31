const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const isDev = process.env.NODE_ENV === 'development';
let db = null;
try { const Database = require('better-sqlite3'); const userDataPath = app.getPath('userData'); const dbPath = path.join(userDataPath,'medo_ps.db'); if (!fs.existsSync(userDataPath)) fs.mkdirSync(userDataPath,{recursive:true}); db = new Database(dbPath); } catch(e) { console.warn('better-sqlite3 unavailable', e); }
function createWindow(){ const win = new BrowserWindow({ width:1200, height:800, webPreferences:{ preload: path.join(__dirname,'preload.js'), contextIsolation:true } }); if (isDev) win.loadURL('http://localhost:5173'); else win.loadFile(path.join(__dirname,'..','dist','index.html')); }
app.whenReady().then(createWindow);
app.on('window-all-closed', ()=>{ if(process.platform!=='darwin') app.quit(); });
ipcMain.handle('ping', async ()=>({ok:true}));