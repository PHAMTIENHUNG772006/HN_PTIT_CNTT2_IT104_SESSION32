// import Random from './components/RamdomNumber'
// import  Layout  from './components/Layout'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
// import Login from './components/Login'
// import ChangeState from './components/ChangeState'
// import Count from './components/Count'
// import Profile from './components/Profile'
// import UserList from './components/UserList'
import Register from "./components/Register";
import Login from "./components/Login";
function App() {


  return (
    <>
     {/* <Profile></Profile>
     <UserList></UserList>
     <Count></Count> */}
     {/* <Random></Random> */}
     {/* <ChangeState></ChangeState> */}
     {/* <Layout></Layout> */}
     {/* <Login></Login> */}
       <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
