import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import PostDetails from './postDetails.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
    <Route path="/" element={<App />} />
    <Route path="/posts/:postId" element={<PostDetails/>} />
  </Routes>
  </BrowserRouter>,
)
