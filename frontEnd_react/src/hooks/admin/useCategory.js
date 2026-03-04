import { useState } from "react";
import { addCategoryApi,getListCategoryApi,addCompanyApi } from "../../api/apiAdmin/categoryApi";
export function useCategory() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(null);
    const [error, setError] = useState(null);
    const [listCategory, setListCategory] = useState([]);

    const fetchListCategory = async () => {
        try {
            setLoading(true);
            const response = await getListCategoryApi();
            setListCategory(response.data);
        } catch (error) {
            setError(error);
        }
    }

    const createCategory = async (formData) => {
        try {
            setLoading(true);
            const response = await addCategoryApi(formData);
            setSuccess(response.data.message);
            setLoading(false);
        } catch (error) {
            console.log("Lỗi thêm danh mục sản phẩm ".concat(error));
        }
    }

    const createCompany = async (formData) => {
        try {
            setLoading(true);
            const response = await addCompanyApi(formData);
            setSuccess(response.data.message);
            setLoading(false);
        } catch (error) {
            console.log("Lỗi thêm danh mục theo hãng thất bại ".concat(error));
        }
    }

    return {
        createCategory, fetchListCategory,
        createCompany, listCategory, loading,
        success, error
    };
}