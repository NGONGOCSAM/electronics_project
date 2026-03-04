export function saleProduct(originalPrice, percentagePrice) {
    const priceClosing = originalPrice * (1 - percentagePrice / 100);
    return priceClosing;
}