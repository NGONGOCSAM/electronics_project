import { useReducer, useState } from "react"
import { ValidationForm } from "../../../lib/ValidationForm"
import { MessageError } from "../../../lib/ValidationForm"
import ConfirmPassword from "../../../lib/ValidationForm"
import { useUser } from "../../../hooks/admin/useUser"
import { checkEmail } from "../../../api/apiAdmin/userApi"
import { initialUserState } from "../../../components/useReducer/initialState"
import { formReducer } from "../../../components/useReducer/formReducer"
import { regex } from "../../../components/regex/regex"
export default function AddUser() {
    const [error, setError] = useState({});
    const userReducer = formReducer(initialUserState);
    const [state, dispatch] = useReducer(userReducer, initialUserState);
    const { addUser, loading, success, Error } = useUser();
    const { regex_email, regex_fullname, regex_password, regex_phoneNumber, regex_account } = regex();

    const handleChange = (event) => {
        dispatch({
            type: 'CHANGE_INPUT',
            payload: {
                name: event.target.name,
                value: event.target.value
            }
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        let error_fullname, error_email, error_password, error_confirm_password, error_phone_number, error_gender, error_account;
        error_fullname = ValidationForm(state.full_name, 'Họ và tên', regex_fullname, MessageError()[1].error_fullname),
            error_email = ValidationForm(state.email, 'email của bạn', regex_email, MessageError()[1].error_email);
        error_password = ValidationForm(state.password, 'mật khẩu', regex_password, MessageError()[1].error_password);
        error_confirm_password = ValidationForm(state.confirmPassword, 'mật khẩu') || ConfirmPassword(state.confirmPassword, state.password, MessageError()[1].error_confirm_password);
        error_phone_number = ValidationForm(state.phone_number, 'số điện thoại', regex_phoneNumber, MessageError()[1].error_phone_number);
        error_gender = ValidationForm(state.gender, 'ô giới tính', null, null);
        error_account = ValidationForm(state.account, 'tài khoản', regex_account, MessageError()[3].error_account);
        const errors = {
            error_fullname,
            error_email,
            error_password,
            error_confirm_password,
            error_phone_number,
            error_gender,
            error_account
        };
        setError(errors);
        if (Object.values(errors).some(Boolean)) return;
        const formData = {...state};
        const emailCheck = await checkEmail(formData.email);
        if (emailCheck) {
            return alert(emailCheck);
        } else {
            await addUser(formData);
            dispatch({ type: 'RESET_FORM' });
        }
    }

    return (
        <section className="container">
            <article className="flex justify-center items-center bg-white mt-3 ml-3 h-14  rounded-xl">
                <h3 className="font-serif text-2xl">Thêm user</h3>
            </article>
            <article className="info-addProduct mt-3 ml-3 bg-white rounded-xl">
                <form onSubmit={handleSubmit} className="grid grid-cols-2 p-10 font-sans text-xl gap-10">
                    <div className="group-form">
                        <label>Họ và Tên <span className="text-red-600">*</span></label>
                        <input
                            className="block border border-black h-[35px] w-[400px] rounded-md pl-4 focus:ring-1 focus:ring-blue-500 outline-none"
                            type="text"
                            value={state.full_name}
                            name="full_name"
                            onInput={handleChange}
                        />
                        <p className="text-red-500 text-[18px]">{error.error_fullname}</p>
                    </div>
                    <div className="group-form">
                        <label>Email <span className="text-red-600">*</span></label>
                        <input
                            className="block border border-black h-[35px] w-[400px] rounded-md pl-4 focus:ring-1 focus:ring-blue-500 outline-none"
                            type="text"
                            value={state.email}
                            name="email"
                            onInput={handleChange}
                        />
                        <p className="text-red-500 text-[18px]">{error.error_email}</p>
                    </div>
                    <div className="group-form">
                        <label>Giới tính:</label>
                        <label className="mx-5">
                            Nam
                            <input
                                className="ml-[10px]"
                                name="gender"
                                type="checkbox"
                                value="male"
                                onChange={handleChange}
                            />
                        </label>
                        <label>
                            Nữ
                            <input
                                className="ml-[10px]"
                                name="gender"
                                type="checkbox"
                                value="female"
                                onChange={handleChange}
                            />
                        </label>
                        <p className="text-red-500 text-[18px]">{error.error_gender}</p>
                    </div>
                    <div className="group-form">
                        <label>Số điện thoại <span className="text-red-600">*</span></label>
                        <input
                            className="block border border-black h-[35px] w-[400px] rounded-md pl-4 focus:ring-1 focus:ring-blue-500 outline-none"
                            type="text"
                            name="phone_number"
                            value={state.phone_number}
                            onInput={handleChange}
                        />
                        <p className="text-red-500 text-[18px]">{error.error_phone_number}</p>
                    </div>
                    <div className="group-form">
                        <label>Cấp tài khoản <span className="text-red-600">*</span></label>
                        <input
                            className="block border border-black h-[35px] w-[400px] rounded-md pl-4 focus:ring-1 focus:ring-blue-500 outline-none"
                            type="text"
                            name="account"
                            value={state.account}
                            onInput={handleChange}
                        />
                        <p className="text-red-500 text-[18px]">{error.error_account}</p>
                    </div>
                    <div className="group-form">
                        <label>Mật khẩu <span className="text-red-600">*</span></label>
                        <input
                            className="block border border-black h-[35px] w-[400px] rounded-md pl-4 focus:ring-1 focus:ring-blue-500 outline-none"
                            type="password"
                            value={state.password}
                            name="password"
                            onInput={handleChange}
                        />
                        <p className="text-red-500 text-[18px] w-[400px]">{error.error_password}</p>
                    </div>
                    <div className="group-form">
                        <label>Nhập lại mật khẩu <span className="text-red-600">*</span></label>
                        <input
                            className="block border border-black h-[35px] w-[400px] rounded-md pl-4 focus:ring-1 focus:ring-blue-500 outline-none"
                            type="text"
                            value={state.confirmPassword}
                            name="confirmPassword"
                            onInput={handleChange}
                        />
                        <p className="text-red-500 text-[18px]">{error.error_confirm_password}</p>

                    </div>
                    <div className="btn-submit">
                        <button type="submit" className="bg-red-600 w-[100px] text-white rounded-md py-2 cursor-pointer hover:scale-90 transition-all" disabled={loading}>
                            {loading ? "Đang lưu..." : "Thêm"}
                        </button>
                    </div>
                    {Error && <p style={{ color: "red" }}>{Error}</p>}
                    {success && <p style={{ color: "green" }}>{success}</p>}
                </form>
            </article>
        </section>
    )
}