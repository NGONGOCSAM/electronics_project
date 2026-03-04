import { initalStateSignUp } from "../../../components/useReducer/initialState";
import { formReducer } from "../../../components/useReducer/formReducer";
import ConfirmPassword, { MessageError, ValidationForm } from "../../../lib/ValidationForm";
import { useState, useReducer } from "react";
import { regex } from "../../../components/regex/regex";
import useCustomer from "../../../hooks/client/useCustomer";
import { useNavigate } from "react-router-dom";
export default function SignUp() {
    const formReducerSignUp = formReducer(initalStateSignUp);
    const [state, dispatch] = useReducer(formReducerSignUp, initalStateSignUp);
    const [error, setError] = useState({});
    const { signUp, error: customerError, loading } = useCustomer();
    const navigate = useNavigate();

    const handleChaneInput = (event) => {
        const { name, value } = event.target;
        dispatch({ type: 'CHANGE_INPUT', payload: { name, value } });
    }

    const handleSignUp = async (event) => {
        event.preventDefault();
        const errorFullname = ValidationForm(state.full_name, 'họ tên của bạn', regex().regex_fullname, MessageError()[1].error_fullname);
        const errorEmail = ValidationForm(state.email, 'email', regex().regex_email, MessageError()[1].error_email);
        const errorPassword = ValidationForm(state.password, 'mật khẩu', regex().regex_password, MessageError()[1].error_password);
        const errorPhoneNumber = ValidationForm(state.phone_number, 'số điện thoại', regex().regex_phoneNumber, MessageError()[1].error_phone_number);
        const errorAddress = ValidationForm(state.address, 'địa chỉ', regex().regex_address, MessageError()[1].error_address);
        const errorConfirmPassword = ValidationForm(state.confirmPassword, "mật khẩu") || ConfirmPassword(state.password, state.confirmPassword, MessageError()[1].error_confirm_password);
        setError({errorFullname, errorEmail, errorPassword, errorPhoneNumber, errorAddress, errorConfirmPassword });

        const newError = {
            errorFullname,
            errorEmail,
            errorPassword,
            errorPhoneNumber,
            errorAddress,
            errorConfirmPassword
        };

        setError(newError);

        if (Object.values(newError).some(Boolean)) return;
        
        const formData = {
            full_name: state.full_name,
            phone_number: state.phone_number,
            email: state.email,
            address: state.address,
            password: state.password
        }
        const result = await signUp(formData);
        if (result) {
            alert(result.message);
            navigate('/sign-in');
            dispatch({ type: 'RESET_FORM' });
        } else {
            alert(customerError);
        }
    }

    return (
        <section className="bg-gray-200 h-[100vh]">
            <div className="flex justify-around items-center p-5">
                <div className="images w-[600px] h-[600px] mr-3">
                    <img className="w-full h-full object-contain object-center" src="https://surl.li/pfknjm" />
                </div>
                <div className="form-sign-up min-w-[650px] bg-white/30 rounded p-4">
                    <h1 className="text-center font-serif text-xl">Đăng ký</h1>
                    <form onSubmit={handleSignUp} className="w-full grid grid-cols-2 gap-8">
                        <div className="group-form">
                            <label>Họ&Tên</label>
                            <input name="full_name" value={state.full_name} onChange={handleChaneInput} className="block outline-none h-10 w-full rounded border border-gray-300 pl-2 font-serif focus:ring ring-blue-500" />
                            <p className="text-red-500 text-[12px]">{error.errorFullname}</p>
                        </div>
                        <div className="group-form">
                            <label>Email</label>
                            <input name="email" value={state.email} onChange={handleChaneInput} className="block outline-none h-10 w-full rounded border border-gray-300 pl-2 font-serif focus:ring ring-blue-500" />
                            <p className="text-red-500 text-[12px]">{error.errorEmail}</p>
                        </div>
                        <div className="group-form">
                            <label>Địa chỉ</label>
                            <input name="address" value={state.address} onChange={handleChaneInput} className="block outline-none h-10 w-full rounded border border-gray-300 pl-2 font-serif focus:ring ring-blue-500" type="password" />
                            <p className="text-red-500 text-[12px]">{error.errorAddress}</p>
                        </div>
                        <div className="group-form">
                            <label>Số điện thoại</label>
                            <input name="phone_number" value={state.phone_number} onChange={handleChaneInput} className="block outline-none h-10 w-full rounded border border-gray-300 pl-2 font-serif focus:ring ring-blue-500" type="password" />
                            <p className="text-red-500 text-[12px]">{error.errorPhoneNumber}</p>
                        </div>
                        <div className="group-form">
                            <label>Mật khẩu</label>
                            <input name="password" value={state.password} onChange={handleChaneInput} className="block outline-none h-10 w-full rounded border border-gray-300 pl-2 font-serif focus:ring ring-blue-500" type="password" />
                            <p className="text-red-500 text-[12px]">{error.errorPassword}</p>
                        </div>

                        <div className="group-form">
                            <label>Xác thực mật khẩu</label>
                            <input name="confirmPassword" value={state.confirmPassword} onChange={handleChaneInput} className="block outline-none h-10 w-full rounded border border-gray-300 pl-2 font-serif focus:ring ring-blue-500" type="password" />
                            <p className="text-red-500 text-[12px]">{error.errorConfirmPassword}</p>
                        </div>
                        {loading ? (
                            <button disabled className="w-full bg-gray-400 p-2 text-center text-white rounded-xl cursor-not-allowed">Đang đăng ký...</button>
                        ) : (
                            <button type="submit" className="w-full bg-red-600 p-2 text-center text-white rounded-xl cursor-pointer hover:scale-95 transition-all">Đăng ký</button>
                        )}
                    </form>
                </div>
            </div>
        </section>
    )
}