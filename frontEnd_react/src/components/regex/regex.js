export function regex() {
    const objectRegex = {
        regex_fullname: /^[A-Za-zÀ-ỹ]+(?:\s[A-Za-zÀ-ỹ]+)+$/,
        regex_password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*\W).{8,}$/,
        regex_email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        regex_account: /^[a-zA-Z0-9_]{3,20}$/,
        regex_phoneNumber: /^\d{10,11}$/,
        regex_category: /^[A-Za-zÀ-ỹ\s]+$/,
        regex_company: /^[A-Za-zÀ-ỹ\s]+$/,
        regex_price_product: /^[0-9]+$/,
        regex_name_product: /^[\p{L}0-9 ]+$/u,
        regex_address: /^[a-zA-ZÀ-ỹ0-9\s,./-]{10,}$/
    }
    return objectRegex;
}

