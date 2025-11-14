const ProductReducer = (state, action) => {
    switch (action.type) {
        case "AUTH":
            return {
                ...state,
                auth_data: action.payload,
            };
        case "PRICING":
            return {
                ...state,
                pricing: action.payload,
            }
        case "SUBSCRIPTION":
            return {
                ...state,
                subscription: action.payload,
            }
        case "JOBS":
            return {
                ...state,
                jobs: action.payload,
            }
        case "JOBS_APPLIED":
            return {
                ...state,
                jobs_applied: action.payload,
            }
        case "JOBS_SAVE":
            return {
                ...state,
                jobs_save: action.payload,
            }
        case "NOTIFICATION":
            return {
                ...state,
                notification: action.payload,
            }
        case "CREDITS":
            return {
                ...state,
                credits: action.payload,
            }
        case "APPLY_RECORD":
            return {
                ...state,
                records: action.payload,
            }
        default:
            return state;
    }
}

export default ProductReducer;