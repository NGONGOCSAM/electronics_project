import { useEffect } from "react";
import useCategory from "../hooks/client/useCategory";
import { ThemeCompanyByCategory } from "./themeCategory";
export default function CompanyByCategoryProvider({ children, name_category }) {
    const { fetchListCompanyByCategory, listCompany } = useCategory();
    useEffect(() => {
        fetchListCompanyByCategory(name_category);
    }, [name_category]);

    return (
        <ThemeCompanyByCategory.Provider value={listCompany}>
            {children}
        </ThemeCompanyByCategory.Provider>
    )
}