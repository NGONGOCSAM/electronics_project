import http from "../../config/server";

export const signUpApi = async (formData) => await http.post("/sign-up", formData);
export const signInApi = async (formData) => await http.post("/sign-in", formData);