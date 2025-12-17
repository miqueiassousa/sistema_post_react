import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import CreatePost from './pages/CreatePost'
import EditPost from './pages/EditPost'
import './index.css'; // <- aqui está o Tailwind

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/criar" element={<CreatePost />} />
          <Route path="/editar/:id" element={<EditPost />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
