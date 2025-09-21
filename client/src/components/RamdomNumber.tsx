import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'

export default function RamdomNumber() {
    const state = useSelector((state :number) => state)
    const dispatch = useDispatch()

    const handleRandom = () => {
        dispatch({
            type: "random"
        })
    }
  return (
    <div>
        <div>[{state.random.join(', ')}]</div>
        <button onClick={handleRandom}>Generate Ramdom Number</button>
    </div>
  )
}
