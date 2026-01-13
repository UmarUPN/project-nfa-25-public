import { BrowserRouter, Route, Routes } from 'react-router-dom';
import PublicLayout from './layouts/public';
import Home from './pages/public';
import Product from './pages/public/product';
import DetailProduct from './pages/public/product/show';
import AdminLayout from './layouts/admin';
import AdminUsers from './pages/admin/users';
import AdminCategories from './pages/admin/categories';
import CategoryEdit from './pages/admin/categories/edit';
import CategoryCreate from './pages/admin/categories/create';
import AdminItems from './pages/admin/items';
import ItemEdit from './pages/admin/items/edit';
import ItemCreate from './pages/admin/items/create';
import Checkout from './pages/public/product/checkout';
import Login from './pages/auth/login';
import Register from './pages/auth/register';
import AdminRentals from './pages/admin/rentals';
import AdminRentalDetails from './pages/admin/rental_details';
import AdminReturns from './pages/admin/returns';
import Riwayat from './pages/public/rental_history';
import RentalDetail from './pages/public/rental_history/show';
import AdminReturnForm from './pages/admin/returns/return';
import Contact from './components/Form';
import AboutUs from './pages/public/about';
import CreateUser from './pages/admin/users/create';
import EditUser from './pages/admin/users/edit';
import Dashboard from './pages/admin/dashboard';



function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<Product />} />
            <Route path="/product/show/:id" element={<DetailProduct />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/riwayat" element={<Riwayat />} />
            <Route path="/rental/:id" element={<RentalDetail />} />
            <Route path="/form" element={<Contact />} />
            <Route path="/about" element={<AboutUs />} />
          </Route>

          {/* Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Admin */}
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
              
              <Route path="users">
                <Route index element={<AdminUsers />} />
                <Route path="create" element={<CreateUser />} />
                <Route path="edit/:id" element={<EditUser />} />
              </Route>

              <Route path="items">
                <Route index element={<AdminItems />} />
                <Route path="create" element={<ItemCreate />} />
                <Route path="edit/:id" element={<ItemEdit />} />
              </Route>

              <Route path="categories">
                <Route index element={<AdminCategories />} />
                <Route path="create" element={<CategoryCreate />} />
                <Route path="edit/:id" element={<CategoryEdit />} />
              </Route>

              <Route path="rentals">
                <Route index element={<AdminRentals />} />
              </Route>

              <Route path="rental_details">
                <Route index element={<AdminRentalDetails />} />
              </Route>

              <Route path="returns">
                <Route index element={<AdminReturns />} />
                <Route path="return/:rental_id" element={<AdminReturnForm />} />
              </Route>
            </Route>
            
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;