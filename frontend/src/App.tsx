import { Route, Routes } from 'react-router-dom'
import Register from './pages/Register'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Soon from './pages/Soon'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Beauty from './pages/Beauty'
import Health from './pages/Health'
import Food from './pages/Food'
import HomeServices from './pages/HomeServices'
import Mobility from './pages/Mobility'
import Rental from './pages/Rental'
import About from './pages/About'
import BecomePro from './pages/BecomePro'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/about" element={<About />} />
          <Route path="/pro" element={<BecomePro />} />
          <Route path="/c/beauty" element={<Beauty />} />
          <Route path="/c/health" element={<Health />} />
          <Route path="/c/food" element={<Food />} />
          <Route path="/c/home" element={<HomeServices />} />
          <Route path="/c/mobility" element={<Mobility />} />
          <Route path="/c/rental" element={<Rental />} />
          <Route path="/c/:id" element={<Soon />} />
          <Route path="*" element={<Soon />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}