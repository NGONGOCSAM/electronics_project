import http from "../../config/server";

export const getListCompanyByCategory = async (name_category) => await http.get(`getListCompanyByCategory/${name_category}`);