import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Search from "./pages/Search";
import StorePage from "./pages/StorePage";
import Navbar from "./components/Navbar";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminDashboard from "./pages/AdminDashboard";
import AdminStores from "./pages/AdminStores";
import AdminProducts from "./pages/AdminProducts";
import OrderSuccess from "./pages/OrderSuccess";
import MyOrders from "./pages/MyOrders";
import AdminOrders from "./pages/AdminOrders";
import StoreOwnerDashboard from "./pages/StoreOwnerDashboard";
import StoreProductList from "./pages/StoreProductList";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import DeliveryDashboard from "./pages/DeliveryDashboard";
import TrackOrder from "./pages/TrackOrder";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <Navbar /> {/* Always visible */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/store/:storeId" element={<StorePage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/stores" element={<AdminStores />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
        <Route path="/store-dashboard" element={<StoreOwnerDashboard />} />
        <Route path="/store/products" element={<StoreProductList />} />
        <Route path="/store/add-product" element={<AddProduct />} />
        <Route path="/store/edit-product/:id" element={<EditProduct />} />
        <Route path="/delivery-dashboard" element={<DeliveryDashboard />} />
        <Route path="/track-order" element={<TrackOrder />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
