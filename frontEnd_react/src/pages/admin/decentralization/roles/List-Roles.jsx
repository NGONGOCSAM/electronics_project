import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faTrash } from "@fortawesome/free-solid-svg-icons";
import { NavLink } from "react-router-dom";
export default function ListRoles() {
    return (
        <section className="container">
            <article className="flex bg-white mt-3 ml-3 h-14 rounded-xl justify-center items-center">
                <h3 className="font-serif text-2xl">Danh sách vai trò</h3>
            </article>
            <article className="bg-white rounded-xl mt-3 ml-3 overflow-auto max-h-[660px]">
                <table className="w-full scroll-my-0 ">
                    <thead>
                        <tr className="bg-blue-100">
                            <th className="p-3 border border-black">STT</th>
                            <th className="p-3 border border-black">Tên vai trò</th>
                            <th className="p-3 border border-black">Mô tả</th>
                            <th className="p-3 border border-black">Ngày tạo</th>
                            <th className="p-3 border border-black">Tác vụ</th>
                        </tr>
                    </thead>
                    <tbody className="text-center">
                        <tr>
                            <td className="py-4">1</td>
                            <td>Admin</td>
                            <td>Quản trị toàn bộ hệ thống</td>
                            <td>20-10-2025</td>
                            <td>
                                <NavLink to={`/admin/edit-roles/1`}><button className="bg-green-600 text-white p-2 rounded-xl cursor-pointer"><FontAwesomeIcon icon={faPencil} /></button></NavLink> | <NavLink to={`/admin/delete-roles/2`}><button className="bg-red-600 text-white p-2 rounded-xl cursor-pointer"><FontAwesomeIcon icon={faTrash} /></button></NavLink>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </article>
        </section>
    )
}