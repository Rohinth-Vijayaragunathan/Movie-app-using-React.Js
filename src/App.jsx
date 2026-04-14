import './css/App.css'
import Home from './pages/Home'
import { Routes, Route } from 'react-router-dom'
import Favorite from './pages/Favorite'
import Navbar from './component/Navbar'
import { MovieProvider } from './Contexts/MovieContext'

function App() {
  
  return (
    <MovieProvider>
      <Navbar />
      <main className='main-content'>
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/favorite' element={<Favorite />}/>
        </Routes>
      </main>
    </MovieProvider>
  )
}

export default App
