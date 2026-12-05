import {useState} from "react";
import cls from './Counter.module.scss'

export const Counter = () => {
    const [count, setCount] = useState(0)

    const increment = () => {
        setCount(count+1);
    }

    return(
        <div>
            <span>{count}</span>
            <button className={cls.button} onClick={increment}>Increment</button>
        </div>
    )
}