import { useState } from "react";
import { getListCompanyByCategory } from "../../api/adminClient/company";

export default function useCategory() {
    const [listCompany, setListCompany] = useState([]);

    const fetchListCompanyByCategory = async (name_category) => {
        const response = await getListCompanyByCategory(name_category);
        setListCompany(response.data);
    }
    return { fetchListCompanyByCategory, listCompany };
}