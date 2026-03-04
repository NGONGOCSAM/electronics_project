import Header_Admin from "./header-admin";
import SideBar_Admin from "./sidebar-admin";
import { Outlet } from "react-router-dom";
export default function AdminLayout() {
    return (
        <>
            <Header_Admin />
            <div className="flex">
                <SideBar_Admin />
                <Outlet />
            </div>
        </>
    )
}