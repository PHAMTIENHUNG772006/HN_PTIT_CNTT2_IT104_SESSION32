import { useSelector } from "react-redux";
import type { User } from "./User";


interface State {
    userList : User[];
}

export default function Profile() {
  const users = useSelector((state : State) => state.userList);
  console.log(users);

  return (
    <div>
     <table style={{border:"1px solid black"}}>
        <tbody>
             {
        users.map((element) =>
        <tr key={element.id}>
            <td>{element.id}</td>
            <td>{element.userName}</td>
            <td>{element.gender}</td>
            <td>{element.dateBirth}</td>
            <td>{element.address}</td>
            <td>
                <button>Sửa</button>
                <button>Xoá</button>
            </td>
        </tr>
        )
      }
        </tbody>
     </table>
    </div>
  );
}
