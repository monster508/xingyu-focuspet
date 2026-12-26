'use strict';

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('focuspetShell', {
  isElectron: true,
  getConfig: () => ipcRenderer.invoke('fp:get-config'),
  saveCloudOrigin: (origin) => ipcRenderer.invoke('fp:save-cloud-origin', origin),
  cancelSetup: () => ipcRenderer.invoke('fp:cancel-setup'),
  openSetup: () => ipcRenderer.invoke('fp:open-setup'),
  retryLocalBackend: () => ipcRenderer.invoke('fp:retry-local-backend'),
});
