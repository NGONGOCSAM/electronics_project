import { Routes, Route } from "react-router-dom";
import AdminLayout from "../components/layout/admin/AdminLayout";
import DashBoard from "../pages/admin/DashBoard";
import AddProduct from "../pages/admin/products/AddProduct";
import RelatedProduct from "../pages/admin/products/AddRelatedProduct";
import ListProduct from "../pages/admin/products/ListProduct";
import UpdateProduct from "../pages/admin/products/UpdateProduct";
import DeleteProduct from "../pages/admin/products/DeleteProduct";
import AddUser from "../pages/admin/users/AddUser";
import EditUser from "../pages/admin/users/UpdateUser";
import ListUser from "../pages/admin/users/ListUser";
import AddPost from "../pages/admin/post/AddPost";
import ListPost from "../pages/admin/post/ListPost";
import EditPost from "../pages/admin/post/UpdatePost";
import AddCategorys from "../pages/admin/categorys/AddCategorys";
import EditCategorys from "../pages/admin/categorys/UpdateCategorys";
import ListCategorys from "../pages/admin/categorys/ListCategorys";
import DeleteUser from "../pages/admin/users/DeleteUser";
import AddRoles from "../pages/admin/decentralization/roles/Add-Roles";
import ListRoles from "../pages/admin/decentralization/roles/List-Roles";
import UpdateRoles from "../pages/admin/decentralization/roles/Update-Roles";
import DeleteRoles from "../pages/admin/decentralization/roles/Delete-Roles";
import AddPermissions from "../pages/admin/decentralization/permissions/Add-Permissions";

export default function AdminRoutes() {
    return (
        <Routes>
            <Route element={<AdminLayout />}>
                <Route index element={<DashBoard />} />
                <Route path="add-product" element={<AddProduct />} />
                <Route path="related-product" element={<RelatedProduct />} />
                <Route path="list-product" element={<ListProduct />} />
                <Route path="edit-product/:id" element={<UpdateProduct />} />
                <Route path="delete-product/:id" element={<DeleteProduct />} />

                <Route path="add-user" element={<AddUser />} />
                <Route path="list-user" element={<ListUser />} />
                <Route path="edit-user/:id" element={<EditUser />} />
                <Route path="delete-user/:id" element={<DeleteUser />} />

                <Route path="add-post" element={<AddPost />} />
                <Route path="list-post" element={<ListPost />} />
                <Route path="edit-post/:id" element={<EditPost />} />

                <Route path="add-categorys" element={<AddCategorys />} />
                <Route path="list-categorys" element={<ListCategorys />} />
                <Route path="edit-categorys/:id" element={<EditCategorys />} />

                <Route path="add-roles" element={<AddRoles />} />
                <Route path="list-roles" element={<ListRoles />} />
                <Route path="edit-roles/:id" element={<UpdateRoles />} />
                <Route path="delete-roles/:id" element={<DeleteRoles />} />

                <Route path="add-permissions" element={<AddPermissions />} />
            </Route>
        </Routes>
    );
}
