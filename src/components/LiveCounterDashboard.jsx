import React, { useCallback, useState } from 'react';

const LiveCounterDashboard = () => {
    const [count, setCount] = useState(0)
    const [show, setShow] = useState(true)

   const toggle = () => setShow((show) => !show);
//    const increase = () => setCount((count) => count + 1)
    const increase = useCallback(() => {
        setCount((prevCount) => prevCount + 1)
    }, [])
   const decrease = () => setCount((count) => count - 1)
   const reset = () => setCount(0)
let message = "";
if(count > 0) {message= "positive number"} 
else if(count < 0) {message= "negative number"}
else {
    message = "start counting"
}

    return (
        <div>
            <button className="toggle-btn" onClick={toggle}>show/hide</button>
            {show && (
                <>
                    <h1 className='counter'counter>{count}</h1>
                    <p className='status'>{message}</p>
                    {count > 10 && <p className="warning">Too High 🚨</p> }
                    {count < -10 && <p className="warning">Too low 🚨</p> }
                    <button onClick={increase}>+</button>
                    <button onClick={decrease}>-</button>
                    <button className='reset-button'onClick={reset}>Reset</button>
                </>
            )}
        </div>
    );
}

export default LiveCounterDashboard;
