import { useState } from "react"
import { addDataUser, getListUser, editUser, updateUser } from "../../api/apiAdmin/userApi";
export const useUser = () => {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(null);
    const [Error, setError] = useState(null);
    const [users, setUsers] = useState([]); 

    const fetchUser = async () => {
        try {
            setLoading(true);
            const response = await getListUser();
            setUsers(response.data.data)
        } catch (error) {
            setError("Lấy danh sách người dùng lỗi ".concat(error));
        } finally {
            setLoading(false);
        }
    }
    const updateUserById = async (formData,id) => {
        try {
            setLoading(true);
            const response = await updateUser(formData, id);
            setSuccess(response.data.message);
        } catch (error) {
            setError("lỗi cập nhật bản ghi theo id".concat(error));
        } finally {
            setLoading(false);
        }
    }
    const recordUserById = async (id) => {
        try {
            const response = await editUser(id);
            return response.data;
        } catch (error) {
            setError("lỗi lấy bản ghi theo id".concat(error));
        } finally {
            setLoading(false);
        }
    }

    const addUser = async (formData) => {
        try {
            setLoading(true);
            setSuccess(null);
            setError(null);
            const response = await addDataUser(formData);
            setSuccess(response);

            setTimeout(() => {
                setSuccess(false);
            },3000)
            return response;
        } catch (error) {
            setError("Thêm người dùng thất bại");
            throw error;
        } finally {
            setLoading(false);
        }
    }
    return {
        addUser, updateUserById, fetchUser, recordUserById, users, loading, Error, success
    }
}

