import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock } from "@fortawesome/free-solid-svg-icons";
import { initalStateUserLogin } from "../../../components/useReducer/initialState";
import { formReducer } from "../../../components/useReducer/formReducer";
import { ValidationForm } from "../../../lib/ValidationForm";
import { regex } from "../../../components/regex/regex";
import { useReducer, useState } from "react";
import { MessageError } from "../../../lib/ValidationForm";
import { loginAccount } from "../../../api/apiAdmin/userApi";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [error, setError] = useState({});
    const { regex_account, regex_password } = regex();
    const reducer = formReducer(initalStateUserLogin);
    const [state, dispatch] = useReducer(reducer, initalStateUserLogin);    
    const navigate = useNavigate();
    const handleChange = (event) => {
        const { name, value } = event.target;
        dispatch({
            type: 'CHANGE_INPUT',
            payload: {
                name, value
            }
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errorAccount = ValidationForm(state.account, 'tài khoản', regex_account, MessageError()[3].error_account);
        const errorPassword = ValidationForm(state.password, 'mật khẩu', regex_password, MessageError()[1].error_password);

        setError({ errorAccount, errorPassword });

        if (Object.values(error).some(Boolean)) return;
        const formData = {
            account: state.account,
            password: state.password
        }
        try {
            const res = await loginAccount(formData);
            localStorage.setItem("accessToken", res.accessToken);
            localStorage.setItem("infoUser", res.infoUser);
            alert(res.message);
            navigate('/admin');
        } catch (err) {
            alert(err.response.data.message);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white w-[400px] m-auto mt-40 rounded shadow-[0px_0px_5px_rgba(0,0,0,.5)] space-y-10 p-5 group-[]:">
            <div>
                <h1 className="text-center text-2xl text-red-700 font-medium">Hệ thống quản trị <FontAwesomeIcon icon={faLock}/> </h1>
                <span className="text-center block text-gray-400">Vui lòng đăng nhập tài khoản của bạn !</span>
            </div>
            <div className="group-form">
                <label>Tài khoản</label>
                <input onInput={handleChange} value={state.account} name="account" className="border w-full pl-2.5 text-[14px] border-gray-300 outline-none py-2.5 rounded-md focus:ring ring-blue-400" type="text" placeholder="Tài khoản" />
                <p className="text-red-500 text-[14px]">{error.errorAccount}</p>
            </div>
            <div className="group-form">
                <label>Mật khẩu</label>
                <input onInput={handleChange} value={state.password} name="password" className="border pl-2.5 w-full text-[14px] border-gray-300 outline-none py-2.5 rounded-md focus:ring ring-blue-400" type="password" />
                <p className="text-red-500 text-[14px]">{error.errorPassword}</p>
            </div>
            <button type="submit" className="w-full py-2.5 text-center rounded-md bg-red-600 text-white cursor-pointer hover:bg-red-500">Đăng nhập</button>
        </form>
    )
}