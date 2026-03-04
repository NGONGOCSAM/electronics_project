export function formReducer(defaultForm) {
    return (state, action) => {
        switch (action.type) {
            case 'SET_FORM':
                return action.payload;
            case 'CHANGE_INPUT':
                return {
                    ...state,
                    [action.payload.name]: action.payload.value
                }
            case 'CHANGE_IMG':
                return {
                    ...state,
                    [action.payload.name] : action.payload.file
                }
            case 'RESET_FORM':
                return defaultForm;
            default:
                return state;
        }
    }
};
