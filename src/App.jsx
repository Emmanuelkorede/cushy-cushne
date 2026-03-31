import {Routes, Route} from 'react-router'
import Home from './pages/Home'
import Order from './pages/Order'
import Menu from './pages/Menu'
import Success from './pages/Success'


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/order" element={<Order />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </>
  )
}

export default App
