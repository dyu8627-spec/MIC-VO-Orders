import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './MainLayout';
import VirtualOffice from './pages/VirtualOffice';
import MyOrders from './pages/MyOrders';
import OrderDetails from './pages/OrderDetails';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<VirtualOffice />} />
          <Route path="transactions/my-orders" element={<MyOrders />} />
          <Route path="transactions/order-details" element={<OrderDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
