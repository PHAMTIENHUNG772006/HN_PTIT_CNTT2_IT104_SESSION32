type Action = {
    type: string;
    payload: string
}

const initialState = {
  id: 1,
  userName: 'Nguyễn Văn Nam',
  gender: 'Nam',
  dateBirth: '20/03/2023',
  address: 'Thanh Xuân, Hà Nội'
};

function userReducer(state = initialState, action: Action) {
  switch (action.type) {
    default:
      return state;
  }
}

export default userReducer;