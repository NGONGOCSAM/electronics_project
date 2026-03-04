import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useUser } from "../../../hooks/admin/useUser";
import { useEffect } from "react";
export default function ListUser() {
    const { fetchUser, users, Error } = useUser();
    useEffect(() => {
        fetchUser();
    }, []);

    return (
        <section className="container font-medium">
            <article className="flex bg-white mt-3 ml-3 h-14 rounded-xl items-center justify-around">
                <h3 className="font-serif text-2xl">Danh sách user</h3>
                <form>
                    <input
                        className="outline-none border border-blue-400 pl-3 h-[35px] w-[300px] rounded-2xl"
                        type="text"
                        placeholder="Tìm kiếm"
                    />
                    <button
                        type="submit"
                        className="ml-2 bg-blue-500 text-white rounded-md p-1.5 cursor-pointer"
                    >
                        Search
                    </button>
                </form>
            </article>

            <article className="bg-white rounded-xl mt-3 ml-3 overflow-auto max-h-[660px]">
                <table className="w-full">
                    <thead>
                        <tr className="bg-blue-100">
                            <th className="p-3 border border-black">STT</th>
                            <th className="p-3 border border-black">Họ và tên user</th>
                            <th className="p-3 border border-black">Giới tính</th>
                            <th className="p-3 border border-black">Số điện thoại</th>
                            <th className="p-3 border border-black">Email</th>
                            <th className="p-3 border border-black">Tác vụ</th>
                        </tr>
                    </thead>

                    <tbody className="text-center">
                        {users.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="py-4 text-gray-500">
                                    Danh sách người dùng trống
                                </td>
                            </tr>
                        ) : (
                            users.map((items, index) => (
                                <tr key={items.id}>
                                    <td className="py-2">{index + 1}</td>
                                    <td className="py-2">{items.full_name}</td>
                                    <td className="py-2">{items.gender}</td>
                                    <td className="py-2">{items.phone_number}</td>
                                    <td className="py-2">{items.email}</td>
                                    <td className="py-2">
                                        <NavLink to={`/admin/edit-user/${items.id}`}>
                                            <button className="bg-green-600 text-white p-2 rounded-xl cursor-pointer">
                                                <FontAwesomeIcon icon={faPencil} />
                                            </button>
                                        </NavLink>
                                        {" | "}
                                        <button className="bg-red-600 text-white p-2 rounded-xl cursor-pointer">
                                            <FontAwesomeIcon icon={faTrash} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </article>
        </section>
    );
}
