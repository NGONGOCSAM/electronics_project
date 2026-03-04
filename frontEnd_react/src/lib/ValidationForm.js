export function ValidationForm(value, field, regex = null, messageError = null) {
    if (value === "") return "Vui lòng nhập ".concat(field);
    if (regex !== null) return !regex.test(value) ? messageError : '';
}

export default function ConfirmPassword(value1, value2, message) {
    const comparePassword = value1 !== value2 ? message : "";
    return comparePassword;
}

export function MessageError() {
    let object = [
        {
            error_name_product: "Tên sản phẩm được phép có chữ và số",
            error_price_product: "Chỉ được phép nhập số"
        },
        {
            error_fullname: "Họ và tên chỉ được phép chứa ký tự chữ cái",
            error_email: "ví dụ Hungnguyen@gmail.com",
            error_password: "Mật khẩu tối thiểu 8 ký tự, bao gồm chữ hoa, thường, số, ít nhất một ký tự đặc biệt",
            error_confirm_password: "Mật khẩu nhập lại không khớp",
            error_phone_number: "Số điện thoại chỉ chứa chữ số, 10 hoặc 11 chữ số",
            error_address: "Địa chỉ quá ngắn"
        },
        {
            error_name_category: "Tên danh mục chỉ được phép chứa chữ cái",
            error_company: "Tên hãng chỉ được phép chứa chữ cái"
        },
        {
            error_account: "Tên tài khoản chỉ chứa chữ Hoa, thường, số, gạch dưới",
        }
    ]
    return object;
}