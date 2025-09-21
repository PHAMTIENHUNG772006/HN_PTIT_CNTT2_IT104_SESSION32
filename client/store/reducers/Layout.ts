type Action = {
    type: string;
    payload: string
}

const initialState = {
  isDarkMode: false,
  color: "#fff",
  textColor: "#000"
};

function colorReducer(state = initialState, action: Action) {
  switch (action.type) {
    case "changeLight":
      { const newMode = !state.isDarkMode;
      return {
        ...state,
        isDarkMode: newMode,
        color: newMode ? "#000" : "#fff",
        textColor: newMode ? "#fff" : "#000"
      }; }
    default:
      return state;
  }
}

export default colorReducer;