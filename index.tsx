
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// --- Error Boundary for Production Stability ---
class ErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean}> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error: any, errorInfo: any) {
    console.error("[App Error]", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0b0e11', color: 'white', textAlign: 'center', padding: '20px' }}>
          <div>
            <h1 style={{ fontWeight: 900, marginBottom: '10px' }}>حدث خطأ تقني</h1>
            <p style={{ opacity: 0.6 }}>يرجى تحديث الصفحة للمتابعة</p>
            <button onClick={() => window.location.reload()} style={{ marginTop: '20px', padding: '10px 20px', background: '#2563eb', border: 'none', borderRadius: '8px', color: 'white', fontWeight: 'bold' }}>تحديث الآن</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// --- Register Service Worker ---
if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('SW Active'))
      .catch(err => console.error('SW Failed', err));
  });
}

// --- Persistence Marketing params ---
(function captureParams() {
  try {
    const params = new URLSearchParams(window.location.search);
    const trackedKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'fbclid', 'gclid', 'ttclid', 'clickid'];
    const saved: any = JSON.parse(localStorage.getItem('captured_marketing_params') || '{}');
    let changed = false;
    params.forEach((v, k) => {
      if (trackedKeys.includes(k.toLowerCase()) || k.toLowerCase().startsWith('utm_')) {
        saved[k] = v;
        changed = true;
      }
    });
    if (changed) localStorage.setItem('captured_marketing_params', JSON.stringify(saved));
  } catch (e) {}
})();

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </React.StrictMode>
  );
}
