import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMobile, faLaptop, faAppleWhole, faTablet, faComputer, faClock, faUser, faSearch, faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { NavLink } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { getListProductFunction } from "../../../api/adminClient/productApi";
import { formatNumber } from "../../../lib/FormatNumber";
import ClipPath from "../../ui/Clip-Path";
import { getLastElement } from "../../../lib/getLastElement";

function HeaderClient() {
    const [searchProduct, setSearchProduct] = useState('');
    const [listProductSearch, setListProductSearch] = useState([]);
    const searchRef = useRef(null);

    const handleSearchProduct = async (event) => {
        const valueInput = event.target.value;
        setSearchProduct(valueInput);

        if (valueInput.length >= 3) {
            const path = `/getListProductSearch/${valueInput}`;
            const { data } = await getListProductFunction(path);
            setListProductSearch(data);
        } else {
            setListProductSearch([]);
        }
    };

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                setListProductSearch([]);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <header className="bg-amber-400">
            <div className="container flex justify-center items-center gap-8 group-[]">
                <a href="/" className="">
                    <img className="w-20 h-20 object-center object-cover rounded-[50%]" src="https://byvn.net/Acxz" alt="" />
                </a>
                <div ref={searchRef} className="search-product relative">
                    <FontAwesomeIcon icon={faSearch} className="absolute top-3.5 left-3.5 text-gray-400 text-[14px]" />
                    <input onChange={handleSearchProduct} name="search-product" value={searchProduct} className="outline-none w-[25rem] h-10 rounded-[100px] pl-10 bg-white text-[12px]" type="text" placeholder='Bạn muốn tìm gì ?' />
                    {listProductSearch.length > 0 ? (
                        <>
                            <ClipPath />
                            <ul className="list-product-search absolute bg-white w-full rounded-md overflow-hidden p-5 mt-2.5 z-20 shadow-[0_0_5px_rgba(0,0,0,0.8)]">
                                <span className="text-gray-500 pl-1 text-[15px]">Sản phẩm gợi ý ({listProductSearch.length})</span>
                                {listProductSearch.map((item) => (
                                    <NavLink to={`/${item.name_category}/${item.slug}`}>
                                        <li
                                            className="cursor-pointer hover:bg-gray-200">
                                            <div className="info-product flex space-x-3 mt-8">
                                                <div className="img-product">
                                                    <img className="w-[60px] h-[60px]" src={item.img_product} />
                                                </div>
                                                <div className="info-product">
                                                    <div className="name_product text-[16px] font-normal">{item.name_product}</div>
                                                    <div className="info-price space-x-2">
                                                        {item.discount === 0 ? (<span className="price_product text-red-500 font-bold text-[14px]">{formatNumber(item.price_product)}</span>) : (<span className="price_product text-red-500 font-bold text-[14px]">{formatNumber(item.discount)}</span>)}
                                                        {item.discount > 0 ? (<span className="old_product line-through text-[12px]">{formatNumber(item.price_product)}</span>) : false}
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    </NavLink>
                                ))}
                            </ul>
                        </>
                    ) : ''}
                </div>
                {!JSON.parse(localStorage.getItem("customer")) ? (
                    <NavLink to={'/sign-in'}><button className="hover:bg-amber-200 rounded-3xl p-2 transition-all cursor-pointer"><FontAwesomeIcon icon={faUser} />Đăng nhập</button></NavLink>
                ) : (<NavLink to={'/profile'}><button className="hover:bg-amber-200 rounded-3xl p-2 transition-all cursor-pointer"><FontAwesomeIcon icon={faUser} />xin chào, {getLastElement(JSON.parse(localStorage.getItem("customer")).full_name)}</button></NavLink>)}
                <NavLink to={'/Cart'}><button className="hover:bg-amber-200 rounded-3xl p-2 transition-all cursor-pointer relative"><FontAwesomeIcon icon={faShoppingCart} />Giỏ hàng <span className="absolute text-[14px] bg-red-500 text-white rounded-full p-0.5 font-bold top-0 left-5"></span></button></NavLink>
            </div>
            <nav className="mt-2.5">
                <ul className="flex justify-center group gap-20">
                    <li className="rounded-md transition-all">
                        <NavLink to={'/smart-phone'}>
                            <FontAwesomeIcon icon={faMobile} /> Điện thoại
                        </NavLink>
                    </li>

                    <li className="rounded-md transition-all">
                        <NavLink to={'/laptop'}>
                            <FontAwesomeIcon icon={faLaptop} /> Laptop
                        </NavLink>
                    </li>
                    <li className="rounded-md transition-all">
                        <NavLink to={'/dong-ho-thong-minh'}>
                            <FontAwesomeIcon icon={faAppleWhole} /> Smartwatch
                        </NavLink>
                    </li>
                    <li className="rounded-md transition-all">
                        <NavLink to={'/tablet'}>
                            <FontAwesomeIcon icon={faTablet} /> Tablet
                        </NavLink>
                    </li>
                    <li className="rounded-md transition-all">
                        <NavLink to={'/PC'}>
                            <FontAwesomeIcon icon={faComputer} /> PC
                        </NavLink>
                    </li>
                    <li className="rounded-md transition-all">
                        <NavLink to={'/dong-ho'}>
                            <FontAwesomeIcon icon={faClock} /> Đồng hồ
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </header>
    )
}
export default HeaderClient;