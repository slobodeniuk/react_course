import { Routes, Route } from 'react-router';
import { HomePage } from './Pages/Homepage';
import { CheckoutPage } from './Pages/checkout/CheckoutPage.jsx';
import { OrdersPage } from './Pages/OrdersPage';
import './App.css'

function App() {
  return (
      <Routes>
          <Route index element={<HomePage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/orders" element={<OrdersPage />} />

      </Routes>

  )
}

export default App
