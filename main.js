const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: true,   // allow Node in renderer (easy mode)
      contextIsolation: false  // disable preload bridge
    },
  });
  win.setMenu(null);
  win.loadFile("index.html");
}

app.whenReady().then(() => {
  createWindow();
});
