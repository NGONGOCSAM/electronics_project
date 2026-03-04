export default function reducerProduct(state, action) {
    switch (action.type) {
        case 'GET_LIST_PRODUCT_BY_CATEGORY':
            return {
                ...state,
                products: action.payload
            }
        case 'GET_LIST_PRODUCT_LASTEST':
            return {
                ...state,
                products: action.payload
            }
        case 'GET_LIST_PRODUCT_DISCOUNT':
            return {
                ...state,
                products: action.payload
            }
        case 'GET_LIST_PRODUCT_ARRANGE':
            return {
                ...state,
                products: action.payload
            }
        case 'GET_LIST_PRODUCT_BY_COMPANY_AND_CATEGORY':
            return {
                ...state,
                products: action.payload
            }
        default:
            return state;
    }
}