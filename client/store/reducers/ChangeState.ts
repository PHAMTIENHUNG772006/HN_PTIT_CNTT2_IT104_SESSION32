type Action = {
    type: string;
    payload: string
}

const initialState = "Rikkei Academy"

function companyReducer(state = initialState, action: Action) {

    console.log(action.type);
    
  switch (action.type) {
    case "changeName":
       return "Rikkei Soft"
    default:
      return state;
  }
}

export default companyReducer;