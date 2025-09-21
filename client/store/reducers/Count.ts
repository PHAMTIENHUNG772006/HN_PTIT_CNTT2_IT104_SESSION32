type Action = {
    type: string;
    payload: string
}

const initialState = 0

function countReducer(state = initialState, action: Action) {

    console.log(action.type);
    
  switch (action.type) {
    case "increase":
       return state + 1
    case "decrease": 
       return state - 1
    default:
      return state;
  }
}

export default countReducer;