import { createStore } from "redux";
// import rootReducer from "./reducers/index";
import { UserReducer } from "./reducers/Author";

// const store = createStore(rootReducer);
const store = createStore(UserReducer);

export default store;