import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/home'
import Posts from './pages/posts'
import Post from './pages/post'
import Nav from './components/nav'

function App() {
  return (
    <div className="section">
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/posts/:id" element={<Post />} />
      </Routes>
    </div>
  )
}

export default App
