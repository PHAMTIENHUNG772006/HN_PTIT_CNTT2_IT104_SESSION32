type Action = {
    type: string;
    payload: string
}

const initialState : number[] = []

function randomReducer(state = initialState, action: Action) {

  switch (action.type) {
    case "random":
        const number  =  Math.ceil(Math.random() * 100)
        return [...state, number];
    default:
      return state;
  }
}

export default randomReducer;