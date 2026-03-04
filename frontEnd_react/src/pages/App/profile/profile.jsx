import { useNavigate } from "react-router-dom";

export default function Profile() {
    const data = JSON.parse(localStorage.getItem("customer"));
    const navigate = useNavigate();
    const logOut = () => {
        localStorage.removeItem("customer");
        navigate('/sign-in');
    }

    return (
        <div className="personal_information max-w-[800px] bg-white rounded-md m-auto my-30 p-5">
            <h1 className="mb-10">Thông tin cá nhân</h1>
            <div className="grid grid-cols-2 gap-9">
                <div className="group-form">
                    <label>Họ & tên</label>
                    <input value={data?.full_name} className="block font-serif w-full outline-none border border-gray-300 focus:ring ring-blue-400 h-10 rounded-md pl-2" type="text" />
                </div>
                <div className="group-form">
                    <label>Email</label>
                    <input value={data?.email} className="block font-serif w-full outline-none border border-gray-300 focus:ring ring-blue-400 h-10 rounded-md pl-2" type="email" />
                </div>
                <div className="group-form">
                    <label>Số điện thoại</label>
                    <input value={data?.phone_number} className="block font-serif w-full outline-none border border-gray-300 focus:ring ring-blue-400 h-10 rounded-md pl-2" type="text" />
                </div>
                <div className="group-form">
                    <label>Địa chỉ</label>
                    <input value={data?.address} className="block font-serif w-full outline-none border border-gray-300 focus:ring ring-blue-400 h-10 rounded-md pl-2" type="text" />
                </div>

                <div className="logout">
                    <button onClick={logOut} className="bg-red-500 text-white p-2 rounded-xl cursor-pointer">Đăng xuất</button>
                </div>
            </div>
        </div>
    )
}