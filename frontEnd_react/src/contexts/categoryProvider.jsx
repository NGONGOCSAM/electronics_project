import { useEffect } from "react";
import { useCategory } from "../hooks/admin/useCategory";
import { ThemeCategory } from "./themeCategory";

export default function CategoryProvider({children}) {
    const { fetchListCategory, listCategory } = useCategory();
    useEffect(() => {
        fetchListCategory();
    }, []);
    return (
        <ThemeCategory.Provider value={listCategory}>
            {children}
        </ThemeCategory.Provider>
    )
}
