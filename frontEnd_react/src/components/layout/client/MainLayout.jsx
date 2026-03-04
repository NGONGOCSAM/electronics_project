import HeaderClient from "./header-client";
import FooterClient from "./footer-client";
import { Outlet } from "react-router-dom";
export default function MainLayout() {
    return (
        <div className="min-h-screen flex flex-col">
            <HeaderClient />

            <main className="flex-1">
                <Outlet />
            </main>

            <FooterClient />
        </div>
    )
}

