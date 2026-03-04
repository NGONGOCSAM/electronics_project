import { useState } from "react";
import { getProductDetailApi, getProductWithCategory } from "../../api/adminClient/productApi";

export default function useProductDetail() {
    const [productDetail, setProductDetail] = useState(null);
    const [category, setCategory] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchProductDetail = async (categorySlug, productSlug) => {
        try {
            setLoading(true);
            setProductDetail(null);
            const response = await getProductDetailApi(categorySlug, productSlug);
            setProductDetail(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Fetch product detail error:", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchProductWithCategory = async (category_id) => {
        try {
            const response = await getProductWithCategory(category_id);
            setCategory(response.data);

        } catch (error) {
            console.error("Fetch product detail error:", error);
        } finally {
            setLoading(false);
        }
    }

    return { fetchProductDetail, productDetail, loading, fetchProductWithCategory, category };
}
