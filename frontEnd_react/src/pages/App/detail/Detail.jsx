import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCartPlus, faMinus, faPlus, faShieldAlt } from "@fortawesome/free-solid-svg-icons"
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation } from "swiper/modules";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useProductDetail from "../../../hooks/client/useDetail";
import { formatNumber } from "../../../lib/FormatNumber";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../store/cartReducer";
export default function Detail() {
    const [count, setCount] = useState(1);
    const { categorySlug, productSlug } = useParams();
    const { fetchProductDetail, productDetail } = useProductDetail();
    const [mainImage, setMainImage] = useState(null);
    const dispatch = useDispatch();

    useEffect(() => {
        fetchProductDetail(categorySlug, productSlug);
    }, [categorySlug, productSlug]);


    useEffect(() => {
        setMainImage(productDetail?.object.img_product);
    }, [productDetail]);

    const handleAddToCart = () => {
        dispatch(addToCart({
            id: productDetail?.object.id,
            name_product: productDetail?.object.name_product,
            price_product: productDetail?.object.discount > 0 ? productDetail?.object.discount : productDetail?.object.price_product,
            discount: productDetail?.object.discount,
            percent: productDetail?.object.percent,
            quantity: count,
            img_product: productDetail?.object.img_product,
        }));
        alert("Đã thêm sản phẩm")
    }

    return (
        <>
            <div className="container-detail flex max-w-6xl m-auto my-10 bg-white rounded-xl overflow-hidden p-10 group-[]:">
                <div className="images w-[400px]">
                    <div className="img-product w-[400px] h-[400px]">
                        <img
                            className="w-full h-full p-5 border border-gray-300"
                            src={mainImage}
                        />
                    </div>
                    <div className="list-img mt-3 w-full bg">
                        <Swiper
                            modules={[Navigation]}
                            spaceBetween={10}
                            slidesPerView={5}
                            navigation
                        >
                            {productDetail?.sub_images.map((img, index) => (
                                <SwiperSlide key={index}>
                                    <div className="w-[70px] h-[70px] cursor-pointer">
                                        <img
                                            src={img}
                                            onMouseEnter={() => setMainImage(img)}
                                            className={`w-full h-full object-contain border border-gray-400`}
                                            alt=""
                                        />
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
                <div className="info-product ml-14 space-y-8">
                    <div className="name_product text-3xl">{productDetail?.object?.name_product}</div>
                    {productDetail?.discount > 0 ? (<div className="price_product text-2xl">Giá bán: <span className="text-red-500">{formatNumber(productDetail?.object.discount)}</span></div>) : (<div className="price_product text-2xl">Giá bán: <span className="text-red-500">{formatNumber(productDetail?.object.price_product)}</span></div>)}
                    <div className="return space-x-3">
                        <span>Chính sách đổi trả:</span>
                        <span><FontAwesomeIcon icon={faShieldAlt} /> Trả hàng miễn phí trong 15 ngày</span>
                    </div>
                    <div className="sale-product flex items-center space-x-3">
                        {productDetail?.percent > 0 ? (<span>Sale khuyến mãi:</span>) : ''}
                        {productDetail?.discount > 0 ? (<div className="old_product line-through">{formatNumber(productDetail?.object?.price_product)}</div>) : ''}
                        {productDetail?.percent > 0 ? (<div className="percent bg-red-500 text-white p-1 text-[14px] rounded-[50%]">{productDetail?.object.percent}%</div>) : ''}
                    </div>
                    <div className="color-product flex">
                        <span>Màu sắc:</span>
                        <div className="list-color-product grid grid-cols-6 gap-2 ml-3">
                            <div className="card-color-product min-w-[70px] text-center border border-gray-300 p-[2px]">
                                <div className="img w-7 h-7 m-auto">
                                    <img className="w-full h-full" src="https://res.cloudinary.com/dilfkqhig/image/upload/v1766216708/images/eqkwk2bulhf33698bkmi.jpg" />
                                </div>
                                <div className="name_color_product text-[14px]">Xanh</div>
                            </div>
                        </div>
                    </div>
                    <div className="quantity flex items-center">
                        <span>Số lượng:</span>
                        <div className="mx-4">
                            {count === 1 ? (<button disabled className="minus border border-gray-300 p-2 opacity-30 cursor-not-allowed"><FontAwesomeIcon icon={faMinus} /></button>) :
                                (
                                    <button onClick={() => setCount(count => count - 1)} className="minus cursor-pointer border border-gray-300 p-2 hover:scale-90 transition-all"><FontAwesomeIcon icon={faMinus} /></button>
                                )}
                            <input value={count} className="outline-none w-[50px] text-center border border-gray-300 p-2 text-red-500" />
                            {count === productDetail?.object.quantity ? (<button disabled className="plus border border-gray-300 p-2 opacity-30 cursor-not-allowed"><FontAwesomeIcon icon={faPlus} /></button>):(<button onClick={() => setCount(count => count + 1)} className="plus cursor-pointer border border-gray-300 p-2 hover:scale-90 transition-all"><FontAwesomeIcon icon={faPlus} /></button>)}
                        </div>
                        <span>Hiện còn {productDetail?.object.quantity} sản phẩm tồn kho</span>
                    </div>
                    <div className="message-quantity">
                        {count === productDetail?.object.quantity ? (<span className="text-red-500">Sản phẩm bạn đã chọn vượt qua sự cho phép</span>) : ''}
                    </div>
                    <div className="btn flex space-x-3">
                        <button onClick={handleAddToCart} className="btn-add-to-cart cursor-pointer border border-red-500 bg-red-200 text-red-500 text-[16px] p-3 hover:scale-95 transition-all"> <FontAwesomeIcon icon={faCartPlus} /> Thêm vào giỏ hàng</button>
                        <button className="btn-buy-now cursor-pointer border bg-red-500 text-white p-3 w-[200px] hover:scale-95 transition-all">Mua ngay</button>
                    </div>
                </div>
            </div>
            <div className="product_related max-w-6xl bg-white m-auto rounded-xl p-4">
                <h1 className="font-bold">Sản phẩm thường mua cùng</h1>
                <div className="list-product grid grid-cols-5 mt-2.5">
                    <div className="card-product w-[220px] h-[450px] border border-gray-300 p-4 rounded-md cursor-pointer mb-[5px]">
                        <div className="images">
                            <img className="w-[200px] h-[200px] object-cover hover:translate-y-[10px] m-auto transition-all" src={"https://cdn.tgdd.vn/Products/Images/57/316203/sac-du-phong-10000mah-magnetic-typecpd-30w-baseus-ppcxm10t-kem-cap-type-c-thumb-600x600.jpg"} />
                        </div>
                        <div className="name-product text-[16px] mt-4">Nắp ốp</div>
                        <div className="price-product text-xl text-red-600 font-bold mt-4">200,000đ</div>
                        <div className="old-product line-through text-[14px]">300,000đ</div>
                        <div className="sale text-[12px]">Chương trình ưu đãi giảm <span className="text-red-500">4%</span></div>
                    </div>
                </div>
            </div>
        </>
    )
}