import { app, BrowserWindow, Menu } from "electron";

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    title: "Critério de Aceite",
    autoHideMenuBar: true
  });

  Menu.setApplicationMenu(null);

  setTimeout(() => {
    win.loadURL("http://localhost:5173");
  }, 2000);
}

app.whenReady().then(() => {
  createWindow();
});