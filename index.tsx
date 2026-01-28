
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = createRoot(rootElement);
// 移除 StrictMode，解决 Recharts 响应式容器在双重挂载下的尺寸计算问题
root.render(
  <App />
);
