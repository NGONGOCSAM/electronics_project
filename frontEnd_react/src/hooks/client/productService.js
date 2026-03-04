import { getListProductFunction } from "../../api/adminClient/productApi";
export const productService = () => {
    
    const fetchProductByFunctionPath = async (path) => {
        try {
            const response = await getListProductFunction(path);
            return response.data;
        } catch (error) {
            console.log("Lỗi lấy danh sách sản phẩm theo chức năng: ", error);
        }
    } 

    return { fetchProductByFunctionPath };
}