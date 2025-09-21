import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux'

export default function Count() {
    const state = useSelector((state : string) => state);
    const dispatch = useDispatch();

    const handleChange = () => {
        dispatch({
            type: "changeName"
        })
    }

  return (
    <div>
        <div>{state.company}</div>
        <button onClick={handleChange} >Change state</button>
    </div>
  )
}
 