import React, { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0); // useState directly
    return (
        <div>
            <button onClick={() => setCount(count + 1)}>+</button>
            <p>{count}</p>
            <button onClick={() => setCount(count - 1)}>-</button>
            <p>{count}</p>
            <button onClick={() => setCount(0)}>Reset</button>
            <p>{count}</p>
        </div>
    )
}

export default Counter;
