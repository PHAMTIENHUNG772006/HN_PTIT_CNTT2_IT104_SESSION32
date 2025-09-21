import { useSelector } from "react-redux";
import type { User } from "./User";

interface State {
    user : User;
}
export default function Profile() {
  const user = useSelector((state: State) => state.user);
  console.log(user);

  return (
    <div>
      <h1>Thông tin cá nhân</h1>
      <div>{user.id}</div>
      <div>{user.userName}</div>
      <div>{user.gender}</div>
      <div>{user.dateBirth}</div>
      <div>{user.address}</div>
    </div>
  );
}
