import { useContext, useMemo, useReducer, useState } from "react"
import { ValidationForm } from "../../../lib/ValidationForm"
import { MessageError } from "../../../lib/ValidationForm"
import { toRawNumber } from "../../../lib/FormatNumber"
import { initialProductState } from "../../../components/useReducer/initialState"
import { formReducer } from "../../../components/useReducer/formReducer"
import { saleProduct } from "../../../lib/SaleProduct"
import { useProduct } from "../../../hooks/admin/useProduct"
import { ThemeCategory } from "../../../contexts/themeCategory"
import { regex } from "../../../components/regex/regex"

export default function RelatedProduct() {
    const productReducer = formReducer(initialProductState);
    const [state, dispatch] = useReducer(productReducer, initialProductState);
    const [error, setError] = useState({});
    const [preView, setPreview] = useState([]);
    const { addProduct, success, loading, Error } = useProduct();
    const ListCategory = useContext(ThemeCategory);
    const { regex_name_product, regex_price_product } = regex();

    useMemo(() => {
        if (state.original_price === "" || state.percent === "") return;
        const sale = saleProduct(state.original_price, state.percent);
        dispatch({
            type: "CHANGE_INPUT",
            payload: {
                name: "discount",
                value: Math.round(sale)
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
        })
    }

    const handleFileImg = (e) => {
        const files = e.target.files[0];
        dispatch({
            type: 'CHANGE_IMG',
            payload: {
                name: e.target.name,
                file: files
            }
        });
        setPreview(URL.createObjectURL(files));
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
        let error_nameProduct = ValidationForm(state.name_product, 'tên sản phẩm', regex_name_product, MessageError()[0].error_name_product);
        let error_priceProduct = ValidationForm(state.price_product, 'giá sản phẩm', regex_price_product, MessageError()[0].error_price_product);
        let error_imgProduct = ValidationForm(state.img_product, 'hình ảnh sản phẩm');
        let error_Description = ValidationForm(state.description, 'mô tả sản phẩm');
        let error_category = ValidationForm(state.category_id, 'danh mục sản phẩm');
        const errors = { error_nameProduct, error_priceProduct, error_imgProduct, error_Description, error_category };
        setError(errors);

        if (Object.values(errors).some(Boolean)) return;
        const formData = new FormData();
        formData.append("name_product", state.name_product);
        formData.append("price_product", state.price_product);
        formData.append("discount", state.discount);
        formData.append("percent", state.percent);
        formData.append("img_product", state.img_product);
        formData.append("description", state.description);
        formData.append("category_id", state.category_id);
        await addProduct(formData);
        setPreview('');
        dispatch({ type: "RESET_FORM" });
    };

    return (
        <section className="container">
            <article className="flex bg-white mt-3 ml-3 h-14 rounded-xl justify-center items-center">
                <h3 className="font-serif text-2xl">Thêm sản phẩm liên quan</h3>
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
                        <img src={preView} className="w-[200px] h-[200px]" />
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
                                <option key={item.id} value={item.id}>
                                    {item.name_category}
                                </option>
                            ))}
                        </select>
                        <p className="text-red-500 text-[18px]">{error.error_category}</p>
                    </div>
                    <div className="btn-submit">
                        <button
                            type="submit"
                            className="bg-red-600 w-[400px] text-white rounded-md py-2 cursor-pointer hover:scale-90 transition-all"
                        >
                            {loading ? "Đang thêm..." : "Thêm sản phẩm"}
                        </button>
                    </div>
                    {Error && <p style={{ color: "red" }}>{Error}</p>}
                    {success && <p style={{ color: "green" }}>{success}</p>}
                </form>
            </article>
        </section>
    )
}
