import { useState } from "react";
import { addProductApi, listProductApi, getProductById, updateProductApi, deleteProductApi } from "../../api/apiAdmin/productApi";

export const useProduct = () => {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(null);
    const [Error, setError] = useState(null);
    const [listProduct, setListProduct] = useState([]);
    const addProduct = async (formData) => {
        try {
            setLoading(true);
            setError(null);
            setSuccess(null);
            const response = await addProductApi(formData);
            setSuccess(response.data.message);
        } catch (error) {
            setError("Lỗi thêm dữ liệu ".concat(error));
        } finally {
            setLoading(false);
        }
    };

    const getListProduct = async () => {
        try {
            setLoading(true);
            setSuccess(false);
            setError(null);
            const response = await listProductApi();
            setListProduct(response.data);
        } catch (error) {
            setError("Lỗi lấy danh sách sản phẩm ".concat(error));
        } finally {
            setLoading(false);
        }
    }

    const fetchProductById = async (id) => {
        try {
            setLoading(true);
            setSuccess(false);
            setError(false);
            const response = await getProductById(id);
            return response.data;
        } catch (error) {
            setError("Lỗi lấy sản phẩm theo id ".concat(error));
        } finally {
            setLoading(false);
        }
    }

    const updateProductById = async (id, formData) => {
        try {
            setSuccess(false);
            setError(false);
            setLoading(true);
            const response = await updateProductApi(id, formData);
            setSuccess(response.data.message);
        } catch (error) {
            setError("Lỗi cập nhật sản phẩm theo id ".concat(error));
        } finally {
            setLoading(false);
        }
    }

    const deleteProductById = async (id) => {
        try {
            setSuccess(false);
            setError(false);
            const response = await deleteProductApi(id);
            setSuccess(response.data.message);
        } catch (error) {
            setError("Lỗi xóa sản phẩm theo id ".concat(error));
        } finally {
            setLoading(false);
        }
    }

    return {
        loading, success,
        Error, listProduct,
        addProduct, getListProduct,
        fetchProductById, updateProductById, deleteProductById
    };
};