import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './style/global.css'


import 'bootstrap/dist/css/bootstrap.min.css';

// @ts-ignore
import 'swiper/css';
// @ts-ignore
import 'swiper/css/navigation';
// @ts-ignore
import 'swiper/css/pagination';
// @ts-ignore
import 'swiper/css/scrollbar';



createRoot(document.getElementById('root')!).render(
  <StrictMode>
       <App />
  </StrictMode>,
)
