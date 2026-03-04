export default function OrderSuccessPage() {
    return (
        <div className="my-30 flex items-center justify-center bg-gray-100 p-4">
            <div className="bg-white w-full max-w-sm rounded-2xl shadow-md p-6 text-center">
                <div className="text-green-600 text-5xl mb-4">✔</div>

                <h1 className="text-xl font-bold mb-2">Đặt hàng thành công</h1>
                <p className="text-gray-500 text-sm mb-6">
                    Cảm ơn bạn đã mua hàng. Đơn hàng của bạn đang được xử lý.
                </p>

                <button className="w-full bg-black text-white py-2 rounded-lg mb-3 hover:opacity-90">
                    Tiếp tục mua sắm
                </button>

                <button className="w-full border py-2 rounded-lg hover:bg-gray-100">
                    Về trang chủ
                </button>
            </div>
        </div>
    );
}