export function toRawNumber(number) {
    if (!number) return 0;
    return Number(number.replace(/[.,%]/g, "")); 
}
export function formatNumber(number) {
    return Intl.NumberFormat().format(number) + ' đ';
}
