import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("electronApi", {
  sendMessage: (message: string) => ipcRenderer.send("message", message),
});