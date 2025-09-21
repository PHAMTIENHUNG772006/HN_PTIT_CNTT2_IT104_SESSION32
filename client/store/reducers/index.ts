import userReducer from "./UserReducer";
import UserListReducer from "./UserList";
import countReducer from './Count'
import randomReducer from './Random'
import companyReducer from './ChangeState'
import colorReducer from './Layout'
import { combineReducers } from "redux";
// import type { theme } from "antd";


const rootReducer = combineReducers({
  user: userReducer,
  userList: UserListReducer,
  count: countReducer,
  random : randomReducer,
  company : companyReducer,
  theme : colorReducer,

});

export default rootReducer;