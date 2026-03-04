import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import AdminRoutes from "./routes/AdminRoutes";
import Login from "./pages/admin/register/login";
import SignUp from "./pages/App/register/signUp";
export default function App() {
    return (    
        <BrowserRouter>
            <Routes>
                {/* ADMIN */}
                <Route path="/user/login" element={<Login />} />
                <Route path="/sign-up" element={<SignUp />} />
                <Route path="/admin/*" element={<AdminRoutes />} />

                {/* CLIENT */}
                <Route path="/*" element={<AppRoutes />} />
            </Routes>
        </BrowserRouter>
    );
}
