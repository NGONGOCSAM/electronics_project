import http from "../../config/server";

export const getListProductFunction = async (path) => await http.get(path);
export const getProductDetailApi = async (categorySlug, productSlug) => await http.get(`/getProductDetail/${categorySlug}/${productSlug}`);

export const getProductWithCategory = async (category_id) => await http.get(
    `/getProductWithCategory/${category_id}`
);