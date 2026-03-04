import { useReducer, useState } from "react";
import { formReducer } from "../../../components/useReducer/formReducer";
import { initalStateSignIn } from "../../../components/useReducer/initialState";
import { MessageError, ValidationForm } from "../../../lib/ValidationForm";
import { regex } from "../../../components/regex/regex";
import useCustomer from "../../../hooks/client/useCustomer";
import { useNavigate } from "react-router-dom";
export default function SignIn() {
    const formReducerSignIn = formReducer(initalStateSignIn);
    const [state, dispatch] = useReducer(formReducerSignIn, initalStateSignIn);
    const { signIn, error: customerError, loading, success } = useCustomer();
    const [error, setError] = useState({});
    const navigate = useNavigate();
    const handleChangeInput = (event) => {
        const { name, value } = event.target;
        dispatch({ type: 'CHANGE_INPUT', payload: { name, value } });
    }

    const handleSignIn = async (event) => {
        event.preventDefault();
        const errorEmail = ValidationForm(state.email, 'email', regex().regex_email, MessageError()[1].error_email);
        const errorPassword = ValidationForm(state.password, 'mật khẩu', regex().regex_password, MessageError()[1].error_password);
        const newError = { errorEmail, errorPassword };
        setError(newError);

        if (Object.values(newError).some(Boolean)) return;

        const formData = {
            email: state.email,
            password: state.password
        }
        const result = await signIn(formData);
        if (result) {
            alert(result.message);
            localStorage.setItem('customer', JSON.stringify(success.infoCustomer));
            navigate('/cart');
            dispatch({ type: 'RESET_FORM' });
        } else {
            alert(customerError);
        }
    }

    return (
        <section className="flex">
            <article>
                <form onSubmit={handleSignIn} className="w-[350px] min-h-screen bg-gray-300 space-y-20 p-5 group">
                    <h1 className="text-2xl text-center">Đăng nhập</h1>
                    <div className="group-form">
                        <label>Email<span className="text-red-500">*</span></label>
                        <input onChange={handleChangeInput} name="email" value={state.email} className="block mt-1 border border-gray-400 w-full h-10 outline-none rounded-xl pl-4 focus:ring ring-blue-500" type="text" />
                        <p className="text-red-500 text-[12px]">{error.errorEmail}</p>
                    </div>

                    <div className="group-form">
                        <label>Mật khẩu <span className="text-red-500">*</span></label>
                        <input onChange={handleChangeInput} name="password" value={state.password} className="block mt-1 border border-gray-400 w-full h-10 outline-none rounded-xl pl-4 focus:ring ring-blue-500" type="password" />
                        <p className="text-red-500 text-[12px]">{error.errorPassword}</p>
                    </div>
                    {loading ? (
                        <button type="submit" className="w-full bg-red-600 p-2 text-center text-white rounded-xl cursor-pointer hover:scale-95 transition-all">Vui lòng chờ...</button>
                    ) : (
                        <button type="submit" className="w-full bg-red-600 p-2 text-center text-white rounded-xl cursor-pointer hover:scale-95 transition-all">Đăng nhập</button>
                    )}
                    <p className="text-[14px] text-center">Bạn chưa có tài khoản vui lòng nhấn <a className="text-blue-600" href="/sign-up">Đăng ký</a></p>
                </form>
            </article>
            <article className="w-full">
                <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/gB1p_GROXEY?autoplay=1&mute=1&loop=1&playlist=gB1p_GROXEY&controls=0&disablekb=1&modestbranding=1&rel=0"
                    title="Background video"
                    frameBorder="0"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                ></iframe>
            </article>
        </section>
    )
}
