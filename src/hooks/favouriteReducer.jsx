export function favReducer(state, action) {
    switch (action.type) {
        case "toggle": {
            const isFav = state.includes(action.payload);

            if (isFav) {
                return state.filter(id => id !== action.payload);
            }

            return [...state, action.payload];
        }

        default:
            return state;
    }
}