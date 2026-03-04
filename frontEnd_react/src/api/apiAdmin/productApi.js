import http from "../../config/server";

export const addProductApi = async (formData) => await http.post('/addProduct', formData, {
    headers: { "Content-Type": "multipart/form-data" }
});
export const getProductById = async (id) => await http.get('/getProductById/' + id)
export const listProductApi = async () => await http.get('/getAllListProduct');
export const updateProductApi = async (id, formData) => await http.patch(`/updateProduct/${id}`, formData);
export const deleteProductApi = async (id) => await http.delete(`/deleteProduct/${id}`);
