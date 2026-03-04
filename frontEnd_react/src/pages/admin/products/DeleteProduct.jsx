import { useNavigate, useParams } from "react-router-dom"
import { useProduct } from "../../../hooks/admin/useProduct";
import { useEffect } from "react";

export default function DeleteProduct() {
    const { id } = useParams();
    const { deleteProductById } = useProduct();
    const redirect = useNavigate();
    useEffect(() => {
        async function deletePrdoduct () {
            await deleteProductById(id);
            redirect('/admin/list-product');
        }   
        deletePrdoduct();
    }, [id]);
}