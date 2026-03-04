import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useContext } from "react"
import { ThemeCompanyByCategory } from "../../contexts/themeCategory"
export function CompanyCategory({ iconFilter, iconArrowTrendUp, filterProductByCompany }) {
    const listCompany = useContext(ThemeCompanyByCategory);
    return (
        <div className="company">
            <ul className="company-list-relate flex space-x-10">
                <li className="border border-blue-500 p-2 rounded-md"><FontAwesomeIcon icon={iconFilter} />Lọc </li>
                {listCompany.map((item) => (
                    <li
                        onClick={()=> filterProductByCompany(item.name_company)}
                        key={item.id}
                        tabIndex={0}
                        className="bg-gray-100 p-2 cursor-pointer rounded-md focus:ring ring-blue-500 hover:border border-blue-500 ">
                        <FontAwesomeIcon icon={iconArrowTrendUp} className="text-blue-500 text-[12px] mr-1" />
                        {item.name_company}
                    </li>
                ))}
            </ul>
        </div>
    )
}