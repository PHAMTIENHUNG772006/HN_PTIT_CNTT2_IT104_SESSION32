import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux'

export default function Count() {
    const state = useSelector((state : number) => state);
    const dispatch = useDispatch();

    const handleIncrease = () => {
        dispatch({
            type: "increase"
        })
    }

    const handleDecrease = () => {
        dispatch({
            type: "decrease"
        })
    }
  return (
    <div>
        <div>{state.count}</div>
        <button onClick={handleIncrease} >Tăng</button>
        <button onClick={handleDecrease} >Giảm</button>
    </div>
  )
}
 