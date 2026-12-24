import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/layout";

import HomePage from "./pages/home-page";
import AuthPage from "./pages/auth-page";
import ProfilePage from "./pages/profile-page";
import ManufacturingPage from "./pages/manufacturing-page";
import ProductsPage from "./pages/products-page";
import MyOrdersPage from "./pages/my-orders-page";
import ProductDetailsPage from "./pages/product-details-page";
import NotificationsPage from "./pages/notifications-page";
function App() {
  return (
    <Routes>
     
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        
     <Route path="/profile" element={<ProfilePage />} />
     <Route path="/manufacturing" element={<ManufacturingPage />} />
         <Route path="/products" element={<ProductsPage />} />
         <Route path="/my-orders" element={<MyOrdersPage />} />
         <Route path="/products/:id" element={<ProductDetailsPage />} />
         <Route path="/notifications" element={<NotificationsPage />} />
      </Route>

    
      <Route
        path="/login"
        element={<AuthPage mode="login" />}
      />

      <Route
        path="/register"
        element={<AuthPage mode="register" />}
      />

     
    </Routes>
  );
}

export default App;