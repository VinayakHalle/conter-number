import React, { useState } from 'react';

function Counter() {

  const [count, setCount] = useState(0);

  const increment = () => {

    setCount(prev => prev + 1);
  };

  const decrement = () => {
    
    setCount(prev => (prev > 0 ? prev - 1 : 0));
  };

  return (
    <div className="p-4 border rounded max-w-sm mx-auto text-center">
      <h2 className="text-2xl font-bold mb-4">Count: {count}</h2>
      <div className="flex justify-center space-x-4">
        <button
          className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded"
          onClick={increment}
        >
          + Increment
        </button>
        <button
          className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded"
          onClick={decrement}
        >
          − Decrement
        </button>
      </div>
    </div>
  );
}

export default Counter;
