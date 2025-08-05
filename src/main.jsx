import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import HomePage from './pages/HomePage'
import Header from './components/Header'
import PostPage from './pages/PostPage'
import CreatePage from './pages/CreatePage'
import EditPage from './pages/EditPage'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Header />}>
          <Route path="/" element={<HomePage />}/>
          <Route path="/post/:id" element={<PostPage />}/>
          <Route path="/edit/:id" element={<EditPage />}/>
          <Route path="/create" element={<CreatePage />}/>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
