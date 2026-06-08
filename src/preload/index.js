import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electron', {
  // สามารถเพิ่ม APIs เพิ่มเติมได้ที่นี่
  // เช่น notifications, system info, etc.
  platform: process.platform
});
