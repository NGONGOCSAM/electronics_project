import { Routes, Route } from 'react-router-dom';
import MainLayout from '../components/layout/client/MainLayout';
import Home from '../pages/Home';
import Cart from '../pages/App/cart/Cart';
import SignIn from '../pages/App/register/signIn';
import Detail from '../pages/App/detail/Detail';
import Category from '../pages/App/category/Category';
import Payment from '../pages/App/payment/Payment';
import Profile from '../pages/App/profile/profile';
import OrderSuccessPage from '../pages/App/order/order';
export default function AppRoutes() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/sign-in" element={<SignIn />} />
                <Route path=":categorySlug" element={<Category />} />
                <Route path=":categorySlug/:productSlug" element={<Detail />} />
                <Route path="/payment" element={<Payment />} />
                <Route path="/orderSuccess" element={<OrderSuccessPage />} />
            </Route>
        </Routes>
    );
}
