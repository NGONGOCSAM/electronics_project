import http from "../../config/server";

export const addCategoryApi = async (formData) => await http.post('/addCategory', formData);
export const addCompanyApi = async (formData) => await http.post('/addCompany', formData);
export const getListCategoryApi = async () => await http.get('/getListCategory');
