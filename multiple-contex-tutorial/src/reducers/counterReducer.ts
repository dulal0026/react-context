type counterAction = 
| {type: "INCREMENT"}
| {type: "DECREMENT"}
| {type: "RESET"}

export function counterReducer(
    state: number,
    action: counterAction
): number {

    switch (action.type) {
        case "INCREMENT":
            return state + 1
        case "DECREMENT":
            return state - 1
        case "RESET":
            return 0
        default:
            return state
    }
}