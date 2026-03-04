import { useState } from "react";
import { signInApi, signUpApi } from "../../api/adminClient/account";

function useCustomer() {
    const [success, setSuccess] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const signUp = async (formData) => {
        try {
            setLoading(true);
            setSuccess(null);
            const response = await signUpApi(formData);
            return response.data;
        } catch (err) {
            setError(
                err.response?.data?.message || "Đăng ký thất bại"
            );
        } finally {
            setLoading(false);
        }
    };

    const signIn = async (formData) => {
        try {
            setLoading(true);
            setSuccess(null);
            const response = await signInApi(formData);
            setSuccess(response.data);
            return response.data;
        } catch (err) {
            setError(
                err.response?.data?.message || "Đăng nhập thất bại"
            );
        } finally {
            setLoading(false);
        }
    };

    return {
        signUp,
        signIn,
        success,
        error,
        loading
    };
}

export default useCustomer;