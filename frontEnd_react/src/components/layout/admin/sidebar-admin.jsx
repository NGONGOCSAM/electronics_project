import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFolder } from "@fortawesome/free-solid-svg-icons";

function SideBar_Admin() {
    return (
        <div className="side-bar h-auto bg-gray-300 w-[320px] text-xl">
            <ul className="mt-8 ml-8">
                <li>
                    <NavLink to="/admin">DashBoard ( Home )</NavLink>
                </li>

                <li className="mt-8">
                    <FontAwesomeIcon className="text-yellow-500" icon={faFolder} />
                    Quản lý sản phẩm
                    <ul className="mx-10">   
                        <li><NavLink to="/admin/add-product">Thêm sản phẩm</NavLink></li>
                        <li><NavLink to="/admin/add-related-product">Thêm sản phẩm liên quan</NavLink></li>
                        <li><NavLink to="/admin/list-product">Danh sách sản phẩm</NavLink></li>
                    </ul>
                </li>

                <li className="mt-8">
                    <FontAwesomeIcon className="text-yellow-500" icon={faFolder} />
                    Quản lý user
                    <ul className="mx-10">
                        <li><NavLink to="/admin/add-user">Thêm user</NavLink></li>
                        <li><NavLink to="/admin/list-user">Danh sách user</NavLink></li>
                    </ul>
                </li>

                <li className="mt-8">
                    <FontAwesomeIcon className="text-yellow-500" icon={faFolder} />
                    Quản lý bài viết
                    <ul className="mx-10">
                        <li><NavLink to="/admin/add-post">Thêm bài viết</NavLink></li>
                        <li><NavLink to="/admin/list-post">Danh sách bài viết</NavLink></li>
                    </ul>
                </li>

                <li className="mt-8">
                    <FontAwesomeIcon className="text-yellow-500" icon={faFolder} />
                    Quản lý danh mục
                    <ul className="mx-10">
                        <li><NavLink to="/admin/add-categorys">Thêm danh mục</NavLink></li>
                        <li><NavLink to="/admin/list-categorys">Danh sách danh mục</NavLink></li>
                    </ul>
                </li>

                <li className="mt-8">
                    <FontAwesomeIcon className="text-yellow-500" icon={faFolder} />
                    Phân quyền
                    <ul className="mx-10">
                        <li><NavLink to="/admin/add-roles">Thêm vai trò</NavLink></li>
                        <li><NavLink to="/admin/list-roles">Danh sách vai trò</NavLink></li>
                        <li><NavLink to="/admin/add-permissions">Thêm quyền</NavLink></li>
                    </ul>
                </li>
            </ul>
        </div>
    );
}

export default SideBar_Admin;
