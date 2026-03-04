import { useContext, useEffect, useReducer, useState } from "react"
import { ValidationForm } from "../../../lib/ValidationForm"
import { MessageError } from "../../../lib/ValidationForm"
import { toRawNumber } from "../../../lib/FormatNumber"
import { initialProductState } from "../../../components/useReducer/initialState"
import { formReducer } from "../../../components/useReducer/formReducer"
import { saleProduct } from "../../../lib/SaleProduct"
import { useProduct } from "../../../hooks/admin/useProduct"
import { ThemeCategory } from "../../../contexts/themeCategory"
import { useParams } from "react-router-dom"

export default function UpdateProduct() {
    const { id } = useParams();
    const productReducer = formReducer(initialProductState);
    const [state, dispatch] = useReducer(productReducer, initialProductState);
    const { updateProductById , fetchProductById, success, loading, Error } = useProduct();
    const [preView, setPreView] = useState(state.img_product);
    const [error, setError] = useState({});
    const ListCategory = useContext(ThemeCategory);

    useEffect(() => {
        async function loadProductById() {
            const [recordProductById] = await fetchProductById(id);
            dispatch({ type: 'SET_FORM', payload: recordProductById });
        }
        loadProductById();
    }, [id]);

    useEffect(() => {
        if (state.original_price === "" || state.percent === "") return;
        const sale = saleProduct(state.original_price, state.percent);
        dispatch({
            type: "CHANGE_INPUT",
            payload: {
                name: "discount",
                value: Math.ceil(sale)
            }
        });
    }, [state.original_price, state.percent]);

    const handleChange = (e) => {
        dispatch({
            type: 'CHANGE_INPUT',
            payload: {
                name: e.target.name,
                value: e.target.value
            }
        });
    }
    
    const handleFileImg = (e) => {
        dispatch({
            type: 'CHANGE_IMG',
            payload: {
                name: e.target.name,
                file: e.target.files[0]
            }
        });
        setPreView(URL.createObjectURL(e.target.files[0]));
    }

    const handleChangeCategorys = (e) => {
        dispatch({
            type: 'CHANGE_INPUT',
            payload: {
                name: 'category_id',
                value: e.target.value
            }
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        let error_nameProduct = ValidationForm(state.name_product, 'tên sản phẩm', /^[A-Za-zÀ-ỹ0-9 ]+$/, MessageError()[0].error_name_product);
        let error_priceProduct = ValidationForm(state.price_product, 'giá sản phẩm', null, null);
        let error_imgProduct = ValidationForm(state.img_product, 'hình ảnh sản phẩm', null, null);
        let error_Description = ValidationForm(state.description, 'mô tả sản phẩm', null, null);
        let error_category = ValidationForm(state.category_id, 'danh mục sản phẩm', null, null);
        setError({
            error_nameProduct,
            error_priceProduct,
            error_imgProduct,
            error_Description,
            error_category
        });

        const errors = { error_nameProduct, error_priceProduct, error_imgProduct, error_Description, error_category };

        if (!Object.values(errors).every(e => !e)) return;
        const formData = new FormData();
        formData.append("name_product", state.name_product);
        formData.append("price_product", state.price_product);
        formData.append("discount", state.discount);
        formData.append("percent", state.percent);
        formData.append("description", state.description);
        formData.append("category_id", state.category_id);
        formData.append("img_product", state.img_product);
        await updateProductById(id, formData);
        dispatch({ type: "RESET_FORM" });
    };

    return (
        <section className="container">
            <article className="flex bg-white mt-3 ml-3 h-14 rounded-xl justify-center items-center">
                <h3 className="font-serif text-2xl">Cập nhật sản phẩm</h3>
            </article>

            <article className="info-addProduct mt-3 ml-3 bg-white rounded-xl">
                <form onSubmit={handleSubmit} className="grid grid-cols-2 p-10 text-xl gap-10">
                    <div className="group-form">
                        <label>Tên sản phẩm <span className="text-red-600">*</span></label>
                        <input
                            name="name_product"
                            value={state.name_product}
                            onInput={handleChange}
                            className="block outline-none text-[16px] border border-black h-[35px] w-[400px] rounded-md pl-4"
                            type="text"
                        />
                        <p className="text-red-500 text-[18px]">{error.error_nameProduct}</p>
                    </div>
                    <div className="group-form">
                        <label>Giá sản phẩm <span className="text-red-600">*</span></label>
                        <input
                            name="price_product"
                            value={state.price_product}
                            onInput={handleChange}
                            className="block outline-none text-[16px] border h-[35px] w-[400px] rounded-md pl-4"
                            type="text"
                        />
                        <p className="text-red-500 text-[18px]">{error.error_priceProduct}</p>
                    </div>

                    <div className="group-form grid grid-cols-2 gap-3">
                        <div className="children-form">
                            <label className="text-[16px]">Giá đã giảm (Sale) <span className="text-red-600">*</span> </label>
                            <input
                                name="discount"
                                value={state.discount}
                                className="block border outline-none border-black h-[35px] w-auto rounded-md pl-4 text-[16px]"
                                type="text"
                            />
                        </div>
                        <div className="children-form">
                            <label className="text-[16px]">Giá gốc <span className="text-red-600">*</span> </label>
                            <input
                                name="original_price"
                                value={state.original_price}
                                onChange={(event) => {
                                    const numberRaw = event.target.value;
                                    dispatch({
                                        type: 'CHANGE_INPUT',
                                        payload: {
                                            name: 'original_price',
                                            value: toRawNumber(numberRaw)
                                        }
                                    });
                                }}
                                className="block border outline-none border-black h-[35px] w-auto rounded-md pl-4 text-[16px]"
                                type="text"
                            />
                        </div>
                        <div className="children-form">
                            <label className="text-[16px]">Phần trăm muốn giảm (%) <span className="text-red-600">*</span> </label>
                            <input
                                name="percent"
                                value={state.percent}
                                onInput={(event) => {
                                    const number = toRawNumber(event.target.value)
                                    dispatch({
                                        type: 'CHANGE_INPUT',
                                        payload: {
                                            name: 'percent',
                                            value: number
                                        }
                                    })
                                }}
                                className="block border outline-none border-black h-[35px] w-auto rounded-md pl-4 text-[16px]"
                                type="text"
                                placeholder="5%, 10%, 20%, 30%, 50%..."
                            />
                        </div>
                    </div>
                    <div className="group-form">
                        <label>Hình ảnh sản phẩm</label>
                        <input
                            name="img_product"
                            type="file"
                            accept="image/*"
                            onChange={handleFileImg}
                            className="block"
                        />
                        <img src={ preView ? preView : state.img_product } className="w-[200px] h-[200px] object-cover" />
                        <p className="text-red-500 text-[18px]">{error.error_imgProduct}</p>
                    </div>  

                    <div className="group-form">
                        <label>Mô tả sản phẩm <span className="text-red-600">*</span></label>
                        <textarea
                            name="description"
                            value={state.description}
                            onChange={handleChange}
                            className="block rounded-md w-[400px] pl-3 h-[200px] outline-none border"
                        />
                        <p className="text-red-500 text-[18px]">{error.error_Description}</p>
                    </div>
                    <div className="children-form">
                        <label>Danh mục sản phẩm <span className="text-red-600">*</span> </label>
                        <select onChange={handleChangeCategorys} className="block border border-black outline-none">
                            <option value="">--chọn--</option>
                            {ListCategory.map(item => (
                                <option selected={item.id === item.id} key={item.id} value={item.id}>
                                    {item.name_category}
                                </option>
                            ))}
                        </select>
                        <p className="text-red-500 text-[18px]">{error.error_category}</p>
                    </div>
                    <div className="btn-submit">
                        <button
                            type="submit"
                            className="bg-blue-600 w-[400px] text-white rounded-md py-2 cursor-pointer hover:scale-90 transition-all"
                        >
                            {loading == true ? "Đang cập nhật..." : "Cập nhật"}
                        </button>
                    </div>
                    {Error && <p style={{ color: "red" }}>{Error}</p>}
                    {success && <p style={{ color: "green" }}>{success}</p>}
                </form>
            </article>
        </section>
    )
}
