import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [input, setInput] = useState('');

  const handleClick = (value: string) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput('');
  };

  const handleDelete = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const handleCalculate = () => {
    try {
      // Evaluate input (Note: consider substituting eval with a custom parser later)
      setInput(Function(`"use strict"; return (${input})`)().toString());
    } catch (error) {
      setInput('Error');
    }
  };

  return (
    <div className='calculator-container'>
      <div className='calculator'>
        {/* Displays state, fallback to '0' when empty */}
        <div className='display'>{input || '0'}</div>

        <div className='buttons'>
          <button className='Key control' onClick={handleClear}>
            AC
          </button>
          <button className='Key control' onClick={handleDelete}>
            DEL
          </button>
          <button className='Key Operator' onClick={() => handleClick('%')}>
            %
          </button>
          <button className='Key Operator' onClick={() => handleClick('/')}>
            /
          </button>
          <button className='Key Number' onClick={() => handleClick('7')}>
            7
          </button>
          <button className='Key Number' onClick={() => handleClick('8')}>
            8
          </button>
          <button className='Key Number' onClick={() => handleClick('9')}>
            9
          </button>
          <button className='Key Operator' onClick={() => handleClick('*')}>
            X
          </button>
          <button className='Key Number' onClick={() => handleClick('4')}>
            4
          </button>
          <button className='Key Number' onClick={() => handleClick('5')}>
            5
          </button>
          <button className='Key Number' onClick={() => handleClick('6')}>
            6
          </button>
          <button className='Key Operator' onClick={() => handleClick('-')}>
            -
          </button>
          <button className='Key Number' onClick={() => handleClick('1')}>
            1
          </button>
          <button className='Key Number' onClick={() => handleClick('2')}>
            2
          </button>
          <button className='Key Number' onClick={() => handleClick('3')}>
            3
          </button>
          <button className='Key Operator' onClick={() => handleClick('+')}>
            +
          </button>
          <button className='Key Number Zero' onClick={() => handleClick('0')}>
            0
          </button>
          <button className='Key Decimal' onClick={() => handleClick('.')}>
            .
          </button>
          <button className='Key Equal' onClick={handleCalculate}>
            =
          </button>
        </div>
      </div>
    </div>
  );
}