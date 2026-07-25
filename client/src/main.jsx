import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import 'swiper/css/thumbs';
import * as bootstrap from 'bootstrap';
window.bootstrap = bootstrap;
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { DonateProvider } from './context/DonateContext.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <DonateProvider>
          <App />
        </DonateProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
