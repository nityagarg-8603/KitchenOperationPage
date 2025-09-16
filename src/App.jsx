import { BrowserRouter, Routes, Route } from 'react-router-dom'
import KitchenOperations from './pages/KitchenOperations'
import OrderManagement from './pages/OrderManagement'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<KitchenOperations />}></Route>
        <Route path='/order' element={<OrderManagement />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
