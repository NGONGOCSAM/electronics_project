import { useEffect, useReducer, useState } from "react"
import { ValidationForm } from "../../../lib/ValidationForm";
import { MessageError } from "../../../lib/ValidationForm"
import { regex } from "../../../components/regex/regex";
import { useUser } from "../../../hooks/admin/useUser";
import { checkEmail } from "../../../api/apiAdmin/userApi"
import { initialUserState } from "../../../components/useReducer/initialState"
import { formReducer } from "../../../components/useReducer/formReducer"
import { useParams } from "react-router-dom";
export default function AddUser() {
    const { recordUserById, updateUserById, loading, success, Error } = useUser();
    const userReducer = formReducer(initialUserState);
    const [state, dispatch] = useReducer(userReducer, initialUserState);
    const [error, setError] = useState({});
    const { id } = useParams();


    const { regex_email, regex_fullname, regex_phoneNumber } = regex();

    useEffect(() => {
        async function loadUser() {
            const [data] = await recordUserById(id);
            dispatch({ type: 'SET_FORM', payload: data });
        }
        loadUser();
    }, [id]);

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
        let error_fullname, error_email, error_phone, error_gender;
        error_fullname = ValidationForm(state.full_name, 'Họ và tên', regex_fullname, MessageError()[1].error_fullname),
            error_email = ValidationForm(state.email, 'email của bạn', regex_email, MessageError()[1].error_email);
        error_phone = ValidationForm(state.phone_number, 'số điện thoại', regex_phoneNumber, MessageError()[1].error_phone_number);
        error_gender = ValidationForm(state.gender, 'vào ô giới tính');
        const errors = {
            error_fullname,
            error_email,
            error_phone,
            error_gender
        };
        setError(errors);
        if (Object.values(errors).every(a => !a)) {
            const formData = {
                full_name: state.full_name,
                phone_number: state.phone_number,
                gender: state.gender,
                email: state.email,
            };
            const emailCheck = await checkEmail(state.email);
            if (emailCheck) {
                alert(emailCheck);
                return;
            } else {
                await updateUserById(formData, id);
                dispatch({ type: 'RESET_FORM' });
            }
        }
    }

    return (
        <section className="container">
            <article className="flex justify-center items-center bg-white mt-3 ml-3 h-14  rounded-xl">
                <h3 className="font-serif text-2xl">Cập nhật user</h3>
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
                                value={state.gender}
                                type="checkbox"
                                onChange={handleChange}
                                checked={state.gender === 'male'}
                            />
                        </label>
                        <label>
                            Nữ
                            <input
                                className="ml-[10px]"
                                name="gender"
                                value="female"
                                type="checkbox"
                                onChange={handleChange}
                                checked={state.gender === 'female'}
                            />
                        </label>
                        <p className="text-red-500 text-[18px]">{error.error_gender}</p>
                    </div>
                    <div className="group-form">
                        <label>Số điện thoại <span className="text-red-600">*</span></label>
                        <input
                            className="block border border-black h-[35px] w-[400px] rounded-md pl-4 focus:ring-1 focus:ring-blue-500 outline-none"
                            type="text"
                            value={state.phone_number}
                            name="phone_number"
                            onInput={handleChange}
                        />
                        <p className="text-red-500 text-[18px]">{error.error_phone}</p>
                    </div>
                    <div className="btn-submit">
                        <button type="submit" className="bg-blue-600 w-[100px] text-white rounded-md py-2 cursor-pointer hover:scale-90 transition-all" disabled={loading}>
                            {loading === true ? "Đang cập nhật..." : "Cập nhật"}
                        </button>
                    </div>
                    {Error && <p style={{ color: "red" }}>{Error}</p>}
                    {success && <p style={{ color: "green" }}>{success}</p>}
                </form>
            </article>
        </section>
    )
}