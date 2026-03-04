import { faFilter, faArrowTrendUp } from "@fortawesome/free-solid-svg-icons"
import { CompanyCategory } from "../../../components/ui/Company"
import SortBar from "../../../components/ui/Sort-Bar"
import CompanyByCategoryProvider from "../../../contexts/CompanyByCategoryProvider"
import { useParams } from "react-router-dom"

export default function SmartWatch() {
    const { id } = useParams();

    return (
        <section className="wrapper w-[1280px] group m-auto mt-5 bg-white rounded-xl p-10 space-y-5">
            <CompanyByCategoryProvider id={id}>
                <CompanyCategory
                    iconFilter={faFilter}
                    iconArrowTrendUp={faArrowTrendUp}
                />
            </CompanyByCategoryProvider>

            <SortBar/>

            <div className="list-product grid grid-cols-5">
                <div className="card-product w-[235px] h-auto group border border-gray-300 p-4 rounded-md cursor-pointer">
                    <div className="images">
                        <img className="w-[200px] h-[200px] object-cover m-auto hover:translate-y-[-10px] transition-all" src="https://cdn.tgdd.vn/Products/Images/42/358669/vivo-y21d-purple-thumb-600x600.jpg" />
                    </div>
                    <div className="name-product text-[18px] mt-4">iphone 15 pro max</div>
                    <div className="price-product text-xl text-red-600 font-bold mt-4">20,000,000 đ</div>
                    <div className="old-product line-through">23,990,000 đ</div>
                    <div className="sale text-[12px]">Chương trình ưu đãi giảm <span className="text-red-500">17%</span></div>
                </div>
            </div>
        </section>
    )
}