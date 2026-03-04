import { formatNumber } from "../../../lib/FormatNumber";
import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
export default function Payment() {
    const [paymentMethod, setPaymentMethod] = useState("");
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const data = JSON.parse(localStorage.getItem("customer"));
    
    const navigate = useNavigate();


    function order() {
        localStorage.removeItem("cart");
        navigate('/orderSuccess');
    }

    return (
        <>
            <h1 className="font-bold text-2xl text-center my-10">Thanh toán</h1>
            <div className="max-w-[1200px] m-auto flex mb-30">
                <section>
                    <div className="group-form-payment w-[650px] border-r border-gray-400 p-5">
                        <span className="text-md font-serif text-xl">Thông tin cá nhân</span>
                        <form className="grid grid-cols-2 gap-10 mt-3">
                            <div className="group-form">
                                <input value={data?.full_name} className="fullname outline-none border border-gray-500 w-full h-8 rounded pl-2 font-serif focus:ring ring-blue-300" placeholder="Họ và tên *" />
                            </div>
                            <div className="group-form">
                                <input value={data?.phone_number} className="phoneNumber outline-none border border-gray-500 w-full h-8 rounded pl-2 font-serif focus:ring ring-blue-300" placeholder="Số điện thoại *" />
                            </div>
                            <div className="group-form">
                                <input value={data?.email} className="email outline-none border border-gray-500 w-full h-8 rounded pl-2 font-serif focus:ring ring-blue-300" placeholder="email *" />
                            </div>
                            <div className="group-form">
                                <input value={data?.address} className="address outline-none border border-gray-500 w-full h-8 rounded pl-2 font-serif focus:ring ring-blue-300" placeholder="Địa chỉ *" />
                            </div>
                        </form>
                        <div className="payment-method mt-10 py-8 border-t border-gray-500">
                            <span className="text-md font-serif text-xl mt-10">Phương thức thanh toán</span>
                            <div className="group-form relative my-5">
                                <label>Thanh toán khi nhận hàng</label>
                                <input name="paymentMethod" value="cashOnDelivery" onChange={(e) => setPaymentMethod(e.target.value)} type="radio" className="w-[15px] h-[15px] absolute top-1.5 ml-2" />
                            </div>
                            <div className="group-form relative my-5">
                                <label>Thanh toán ngân hàng</label>
                                <input name="paymentMethod" value="bankTransfer" onChange={(e) => setPaymentMethod(e.target.value)} type="radio" className="w-[15px] h-[15px] absolute top-1.5 ml-2" />
                            </div>
                            {paymentMethod === "bankTransfer" && (
                                <div className="group-form qr-code flex">
                                    <div className="img_qr_code w-[300px] h-[200px]">
                                        <img className="w-full h-full" src="https://www.msb.com.vn/documents/20121/0/ma-qr-ngan-hang-msb.png/bd8d4c16-b029-f8ae-67fb-40c1628d2134?t=1733369833635" />
                                    </div>
                                    <div className="info_qr_code p-3 w-full">
                                        <dl>
                                            <div className="flex justify-between border-b border-gray-500 py-2">
                                                <dt>Ngân hàng: </dt>
                                                <dd>ViettinBank</dd>
                                            </div>
                                            <div className="flex justify-between border-b border-gray-500 py-2">
                                                <dt>Chủ tài khoản: </dt>
                                                <dd>NGO NGOC SAM</dd>
                                            </div>
                                            <div className="flex justify-between py-2">
                                                <dt>Số tài khoản: </dt>
                                                <dd>106874619503</dd>
                                            </div>
                                        </dl>
                                    </div>
                                </div>
                            )}
                            {paymentMethod === 'bankTransfer' || paymentMethod === 'cashOnDelivery' ? (
                                <button onClick={order} className="bg-red-500 text-white p-2 rounded-md mt-15 cursor-pointer hover:scale-95 transition-all">Hoàn tất</button>
                            ) : ''}
                        </div>
                    </div>
                </section>
                <section>
                    <div className="p-5">
                        <span className="text-md font-serif text-xl">Thông tin đơn hàng của bạn</span>
                        {cart.map(item => (
                            <dl className="border-b-2 border-dashed">
                                <div className="flex justify-between border-b border-gray-400 py-3">
                                    <dt>Tên sản phẩm:</dt>
                                    <dd>{ item.name_product }</dd>
                                </div>
                                <div className="flex justify-between border-b border-gray-400 py-3">
                                    <dt>Số lượng:</dt>
                                    <dd>{ item.quantity }</dd>
                                </div>
                                <div className="flex justify-between py-3">
                                    <dt>Giá tiền:</dt>
                                    <dd>{formatNumber(item.price_product) }</dd>
                                </div>
                            </dl>
                        ))}
                    </div>
                </section>
            </div>
        </>
    )
}