import { Routes, Route } from 'react-router';
import { HomePage } from './Pages/Homepage';
import { ChechoutPage } from './Pages/checkout/CheckoutPage.jsx';
import { OrdersPage } from './Pages/OrdersPage';
import './App.css'

function App() {
  return (
      <Routes>
          <Route index element={<HomePage />} />
          <Route path="/checkout" element={<ChechoutPage />} />
          <Route path="/orders" element={<OrdersPage />} />

      </Routes>

  )
}

export default App
