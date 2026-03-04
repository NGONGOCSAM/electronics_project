import { initialCategoryState, initialCompanyState } from "../../../components/useReducer/initialState"
import { formReducer } from "../../../components/useReducer/formReducer"
import { useContext, useReducer, useState } from "react";
import { ValidationForm } from "../../../lib/ValidationForm";
import { MessageError } from "../../../lib/ValidationForm";
import { regex } from "../../../components/regex/regex";
import { useCategory } from "../../../hooks/admin/useCategory";
import { ThemeCategory } from "../../../contexts/themeCategory";
export default function AddCategorys() {
    const categoryReducer = formReducer(initialCategoryState);
    const companyReducer = formReducer(initialCompanyState);
    const [stateCategory, dispatchCategory] = useReducer(categoryReducer, initialCategoryState);
    const [stateCompany, dispatchCompany] = useReducer(companyReducer, initialCompanyState);
    const [errorCategory, setErrorsCategory] = useState({});
    const [errorCompany, setErrorsCompany] = useState({});
    const listCategory = useContext(ThemeCategory);

    const { regex_category, regex_company } = regex();
    const { createCategory, createCompany, loading, success } = useCategory();

    const changeInput = (event) => {
        const { name, value } = event.target;
        dispatchCategory({
            type: 'CHANGE_INPUT',
            payload: { name, value }
        });
    }

    const handleChangeCompany = (e) => {
        const { name, value } = e.target;
        dispatchCompany({
            type: 'CHANGE_INPUT',
            payload: { name, value }
        });
    }

    const handleSubmitCategory = async (event) => {
        event.preventDefault();

        const message_error_category = ValidationForm(
            stateCategory.name_category,
            'tên danh mục',
            regex_category,
            MessageError()[2].error_name_category
        );

        const message_empty_description = ValidationForm(
            stateCategory.description,
            'mô tả'
        );

        const errors = {
            message_error_category,
            message_empty_description
        };

        setErrorsCategory(errors);

        if (Object.values(errors).some(e => e)) return;
        const formData = {
            name_category: stateCategory.name_category,
            description: stateCategory.description
        }
        
        await createCategory(formData);
        dispatchCategory({ type: "RESET_FORM" });
    };

    const handleSubmitCompany = async (event) => {
        event.preventDefault();
        const message_name_company = ValidationForm(stateCompany.name_company, 'tên hãng', regex_company, MessageError()[2].error_company);
        const message_error_category_compay = ValidationForm(stateCompany.category_id, 'tên danh mục');
        const errors = { message_name_company, message_error_category_compay };
        setErrorsCompany(errors);
        if (Object.values(errors).some(e => e)) return;
        const formData = {
            name_company: stateCompany.name_company,
            category_id: stateCompany.category_id
        }
        await createCompany(formData);
        dispatchCompany({ type: 'RESET_FORM' });
    }

    return (
        <section className="container flex justify-center items-center space-x-10">
            <article className="w-[300px] h-[400px] bg-gray-200 rounded-md">
                <form onSubmit={handleSubmitCategory} className="p-3 space-y-10">
                    <h2 className="text-center text-2xl">Thêm danh mục</h2>
                    <div className="group-form">
                        <label className="text-xl">Tên danh mục <span className="text-red-500">*</span></label>
                        <input onChange={changeInput} name="name_category" value={stateCategory.name_category} type="text" className="outline-none block pl-2 border w-full h-[35px] rounded-md focus:ring ring-blue-500" />
                        <p className="text-red-500">{errorCategory.message_error_category}</p>
                    </div>

                    <div className="group-form">
                        <label className="text-xl">Mô tả <span className="text-red-500">*</span></label>
                        <input onChange={changeInput} name="description" value={stateCategory.description} type="text" className="outline-none block pl-2 border w-full h-[35px] rounded-md focus:ring ring-blue-500" />
                        <p className="text-red-500">{errorCategory.message_empty_description}</p>
                    </div>

                    <div className="btn-submit">
                        <button
                            type="submit"
                            className="bg-red-600 w-full text-white rounded-md py-2 cursor-pointer hover:scale-90 transition-all"
                        >
                            {loading ? "Đang thêm.." : "Thêm"}
                        </button>
                    </div>
                    {success && <p className="text-green-500 text-center">{success}</p>}
                </form>
            </article>
            <article className="w-[400px] bg-gray-200 h-[400px] rounded-md">
                <form onSubmit={handleSubmitCompany} className="p-3 space-y-10">
                    <h2 className="text-center text-2xl">Thêm hãng ứng theo sản phẩm</h2>
                    <div className="group-form">
                        <label className="text-xl">Tên hãng <span className="text-red-500">*</span></label>
                        <input onChange={handleChangeCompany} name="name_company" value={stateCompany.name_company} type="text" className="outline-none block pl-2 border w-full h-[35px] rounded-md focus:ring ring-blue-500" placeholder="ví dụ Samsung, oppo, iphone" />
                        <p className="text-red-500">{errorCompany.message_name_company}</p>
                    </div>

                    <div className="group-form">
                        <label className="text-xl">Hãng thuộc danh mục <span className="text-red-500">*</span></label>
                        <select onChange={handleChangeCompany} name="category_id" className="block border outline-none mt-3">
                            <option>--Chọn--</option>
                            {listCategory.map((items) => (
                                <option key={items.id} value={items.id}>{items.name_category}</option>
                            ))};
                        </select>
                        <p className="text-red-500">{errorCompany.message_error_category_compay}</p>
                    </div>

                    <div className="btn-submit">
                        <button
                            type="submit"
                            className="bg-red-600 w-full text-white rounded-md py-2 cursor-pointer hover:scale-90 transition-all"
                        >
                            {loading ? "Đang thêm..." : "Thêm"}
                        </button>
                    </div>
                    {success && <p className="text-green-500 text-center">{success}</p>}
                </form>
            </article>
        </section>
    )
}
