import http from "../../config/server";

export const getListUser = async () => await http.get('/getAllListUser');
export const deleteUser = async (id) => await http.delete(`/deleteUser/${id}`);
export const editUser = async (id) => await http.get(`/getRecordById/${id}`);
export const updateUser = async (formData, id) => await http.patch(`updateUser/${id}`, formData);

export const addDataUser = async (formData) => {
    const response = await http.post('/addDataUser', formData);
    return response.data.message;
}
export const checkEmail = async (email) => {
    const response = await http.post('/checkEmailExist', { email });
    return response.data.message;
}

export const loginAccount = async (formData) => {
    const response = await http.post('/loginAccount', formData);
    return response.data;
}

