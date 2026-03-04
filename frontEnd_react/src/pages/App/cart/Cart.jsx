import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartFlatbedSuitcase } from "@fortawesome/free-solid-svg-icons";
import { formatNumber } from "../../../lib/FormatNumber";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { removeFromCart } from "../../../store/cartReducer";

export default function Cart() {
    const [cart, setCart] = useState(JSON.parse(localStorage.getItem("cart")) || []);
    const navigate = useNavigate();

    const total = cart.reduce((sum, item) => sum + item.price_product * item.quantity, 0);
    const dispatch = useDispatch();

    const handleRemoveCart = (id) => {
        dispatch(removeFromCart(id));
        setCart(prev => prev.filter(item => item.id !== id));
    }

    const Payment = () => {
        if (!JSON.parse(localStorage.getItem("customer"))) {
            alert("Vui lòng đăng nhập trước khi mua hàng");
            navigate('/sign-in');
        } else {
            navigate('/payment');
        }
    }

    return (
        <>
            {cart.length > 0 ? (
                <div className="shopping-cart max-w-6xl m-auto bg-white rounded-md shadow my-14 overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-200 text-[14px]">
                            <tr>
                                <th className="p-3 text-left">
                                    <input type="checkbox" className="mr-2" />
                                    Sản phẩm
                                </th>
                                <th className="p-3 text-center">Đơn giá</th>
                                <th className="p-3 text-center">Số lượng</th>
                                <th className="p-3 text-center">Tạm tính</th>
                                <th className="p-3 text-center">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cart.map((item) => (
                                <tr className="border-b">
                                    <td className="p-3">
                                        <div className="flex">
                                            <input type="checkbox" className="mt-2" />
                                            <img
                                                src={item.img_product}
                                                alt="product"
                                                className="w-20 h-20 object-cover"
                                            />
                                            <div>
                                                <p className="text-sm font-medium ml-2">
                                                    {item.name_product}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-3 text-center">
                                        <span className="text-sm">{formatNumber(item.price_product)}</span>
                                    </td>
                                    <td className="p-3 text-center">
                                        <input
                                            type="text"
                                            value={item.quantity}
                                            className="w-10 text-center outline-none"
                                        />
                                    </td>
                                    <td className="p-3 text-center text-red-500 font-semibold">
                                        {formatNumber(item.price_product * item.quantity)}
                                    </td>
                                    <td className="p-3 text-center">
                                        <button onClick={() => handleRemoveCart(item.id)} className="text-red-500 cursor-pointer hover:underline">
                                            Xóa
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="total p-3 flex justify-center space-x-3 font-bold text-[18px]">
                        <span>Tổng tiền:</span>
                        <span>{formatNumber(total)}</span>
                    </div>
                    <div className="bg-red-500 w-[150px] m-auto text-center p-2 text-white font-bold rounded-md mb-4 cursor-pointer hover:scale-95 transition-all">
                        <button onClick={Payment}>Thanh toán</button>
                    </div>
                </div>
            ) : (
                <div className="w-[400px] h-auto mx-auto mt-20 text-center space-y-6 mb-[150px] group-[]:">
                    <span className="cart-empty"><FontAwesomeIcon className="text-8xl text-blue-600" icon={faCartFlatbedSuitcase} /></span>
                    <span className="block text-[20px] font-bold">
                        Giỏ hàng trống
                    </span>
                    <span className="block text-gray-400">
                        Không có sản phẩm nào trong giỏ hàng
                    </span>
                    <NavLink to={'/'}>
                        <button
                            className="w-full p-3 bg-blue-500 cursor-pointer text-white rounded-md text-[18px] hover:bg-blue-400 transition-all">
                            Về trang chủ
                        </button>
                    </NavLink>
                </div>
            )}
        </>

    );
}
