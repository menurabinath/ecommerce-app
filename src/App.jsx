import { Routes,Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './Pages/Home'
import Cart from './Pages/Cart'
import Product from './Pages/Product'
import Profile from './Pages/Profile'

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </>
  );
}

export default App
