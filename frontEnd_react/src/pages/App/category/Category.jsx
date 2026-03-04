import { faFilter, faArrowTrendUp } from "@fortawesome/free-solid-svg-icons"
import { CompanyCategory } from "../../../components/ui/Company"
import SortBar from "../../../components/ui/Sort-Bar"
import CompanyByCategoryProvider from "../../../contexts/CompanyByCategoryProvider"
import { NavLink, useParams } from "react-router-dom"
import { useEffect, useReducer, useState } from "react"
import { productService } from "../../../hooks/client/productService"
import { formatNumber } from "../../../lib/FormatNumber"
export default function Category() {
    function reducer(state, action) {
        switch (action.type) {
            case 'CATEGORY':
                return {
                    category: action.payload,
                    brand: null,
                    sapXep: null
                }
            case 'BRAND':
                return {
                    ...state,
                    brand: action.payload,
                    sapXep: null
                }
            case 'SORT':
                return {
                    ...state,
                    sapXep: action.payload
                }
            default:
                return state;
        }
    }
    const { categorySlug } = useParams();
    const { fetchProductByFunctionPath } = productService();
    const [listProduct, setListProduct] = useState([]);
    const query = {
        category: categorySlug,
        brand: null,
        sapXep: null
    }
    const [state, dispatch] = useReducer(reducer, query);
    
    useEffect(() => {
        dispatch({ type: 'CATEGORY', payload: categorySlug });
    }, [categorySlug]);

    useEffect(() => {
        const fetchData = async () => {
            let path = `/getListProductByFunction?category_id=${state.category}`;
            if (state.brand) path += `&brand=${state.brand}`;
            if (state.sapXep) path += `&sort=${state.sapXep}`;

            let data = await fetchProductByFunctionPath(path);
            setListProduct(data);
        }
        fetchData();
    }, [state]);

    const getListProductByCompany = (name_company) => {
        dispatch({
            type: 'BRAND',
            payload: name_company
        });
    }

    const handleSort = (typeSort) => {
        dispatch({
            type: 'SORT',
            payload: typeSort
        });
    }

    return (
        <section className="wrapper w-[1280px] group m-auto mt-5 bg-white rounded-xl p-10 space-y-5">
            <CompanyByCategoryProvider name_category={categorySlug}>
                <CompanyCategory
                    filterProductByCompany={getListProductByCompany}
                    iconFilter={faFilter}
                    iconArrowTrendUp={faArrowTrendUp}
                />
            </CompanyByCategoryProvider>

            <SortBar
                lastest={handleSort}
                discount={handleSort}
                sortType={handleSort}
            />
            <div className="list-product grid grid-cols-5">
                {listProduct.map((item) => (
                    <NavLink to={`/${categorySlug}/${item.slug}`}>
                        <div key={item.id} className="card-product w-[235px] h-[450px] border border-gray-300 p-4 rounded-md cursor-pointer mb-[5px]">
                            <div className="images">
                                <img className="w-[200px] h-[200px] object-cover hover:translate-y-[10px] m-auto transition-all" src={item.img_product} />
                            </div>
                            <div className="name-product text-[16px] mt-4">{item.name_product}</div>
                            {
                                item.discount === 0 ?
                                    (<div className="price-product text-xl text-red-600 font-bold mt-4">{formatNumber(item.price_product)}</div>)
                                    : (<div className="price-product text-xl text-red-600 font-bold mt-4">{formatNumber(item.discount)}</div>)
                            }
                            {item.discount > 0 ? <div className="old-product line-through text-[14px]">{formatNumber(item.price_product)}</div> : ''}
                            {item.percent > 0 ? (<div className="sale text-[12px]">Chương trình ưu đãi giảm <span className="text-red-500">{item.percent}%</span></div>) : ''}
                        </div>
                    </NavLink>
                ))}
            </div>
            <div className="see-more w-[300px] m-auto">
                <button className="border w-full cursor-pointer border-blue-600 p-3 text-blue-600 rounded-md font-bold">Xem thêm {listProduct.length} điện thoại</button>
            </div>
        </section>
    )
}