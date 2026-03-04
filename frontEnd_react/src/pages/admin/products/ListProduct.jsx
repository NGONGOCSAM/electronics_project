import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useProduct } from "../../../hooks/admin/useProduct";
import { useEffect } from "react";
import { formatNumber } from "../../../lib/FormatNumber";
export default function ListProduct() {
    const { getListProduct, listProduct, loading } = useProduct();
    useEffect(() => {
        getListProduct();
    }, []);
    return (
        <section className="container font-medium">
            <article className="flex bg-white mt-3 ml-3 h-14 rounded-xl items-center justify-around">
                <h3 className="font-serif text-2xl">Danh sách sản phẩm</h3>
                <form>
                    <input className="outline-none border border-blue-400 pl-3 h-[35px] w-[300px] rounded-2xl" type="text" placeholder="Tìm kiếm" />
                    <button type="submit" className="ml-2 bg-blue-500 text-white rounded-md p-1.5 cursor-pointer">Search</button>
                </form>
            </article>
            <article className="bg-white rounded-xl mt-3 ml-3 overflow-auto max-h-[660px]">
                <table className="w-full scroll-my-0 ">
                    <thead>
                        <tr className="bg-blue-100">
                            <th className="p-3 border border-black">STT</th>
                            <th className="p-3 border border-black">Tên sản phẩm</th>
                            <th className="p-3 border border-black">Giá sản phẩm</th>
                            <th className="p-3 border border-black">Giá ưu đãi (Sale) </th>
                            <th className="p-3 border border-black">Phần trăm</th>
                            <th className="p-3 border border-black">Hình ảnh</th>
                            <th className="p-3 border border-black">Tác vụ</th>
                        </tr>
                    </thead>
                    <tbody className="text-center">
                        {loading ? "Đang tải..." : ''}
                        {listProduct.length > 0 ? (listProduct.map((item, index) => (
                            <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td>{item.name_product}</td>
                                <td className="text-red-500">{formatNumber(item.price_product)}</td>
                                {item.discount === 0 || item.discount === null ? (<td className="text-gray-500 text-[12px]">Chưa có giá ưu đãi</td>) : <td className="text-red-500">{formatNumber(item.discount)}</td>}
                                {item.percent === 0 || item.percent === null ? (<td className="text-gray-500 text-[12px]">Chưa có %</td>) : (<td>{item.percent}%</td>)}
                                <td><img className="w-[100px] h-[100px] m-auto my-3" src={item.img_product} /></td>
                                <td>
                                    <NavLink to={`/admin/edit-product/${item.id}`}><button className="bg-green-600 text-white p-2 rounded-xl cursor-pointer"><FontAwesomeIcon icon={faPencil} /></button></NavLink> | <NavLink to={`/admin/delete-product/${item.id}`}><button className="bg-red-600 text-white p-2 rounded-xl cursor-pointer"><FontAwesomeIcon icon={faTrash} /></button></NavLink>
                                </td>
                            </tr>
                        ))) : (
                            <tr>
                                <td colSpan="8" className="py-4 text-gray-500">
                                    Danh sách sản phẩm trống
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </article>
        </section>
    )
}