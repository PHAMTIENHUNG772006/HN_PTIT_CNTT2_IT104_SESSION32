type Action = {
  type: string;
  payload: string;
};

interface User {
  id: number;
  userName: string;
  gender: string;
  dateBirth: string;
  address: string;
}

const initialState: User[] = [
  {
    id: 1,
    userName: "Nguyễn Văn Nam",
    gender: "Nam",
    dateBirth: "20/03/2023",
    address: "Thanh Xuân, Hà Nội",
  },

  {
    id: 2,
    userName: "Nguyễn Văn B",
    gender: "Nữ",
    dateBirth: "20/11/2024",
    address: "Cầu Giấy, Hà Nội",
  },
];

function userListReducer(state = initialState, action: Action) {
  switch (action.type) {
    default:
      return state;
  }
}

export default userListReducer;
