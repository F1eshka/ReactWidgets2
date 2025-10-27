import React, { useState } from 'react';
import './Calculator.css'; 

export default function Calculator() {
  const [previousValue, setPreviousValue] = useState(null); 
  const [currentValue, setCurrentValue] = useState('0');   
  const [operator, setOperator] = useState(null);         

  // --- ЛОГИКА КАЛЬКУЛЯТОРА ---

  const handleDigitClick = (digit) => {
    setCurrentValue(currentValue === '0' ? digit : currentValue + digit);
  };

  const handleDotClick = () => {
    if (!currentValue.includes('.')) {
      setCurrentValue(currentValue + '.');
    }
  };

  const handleOperatorClick = (op) => {
    if (previousValue !== null) {
      handleEqualsClick();
    }
    setPreviousValue(currentValue);
    setCurrentValue('0'); 
    setOperator(op);
  };

  const handleEqualsClick = () => {
    if (previousValue === null || operator === null) {
      return;
    }

    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);
    let result = 0;

    switch (operator) {
      case '+':
        result = prev + current;
        break;
      case '−':
        result = prev - current;
        break;
      case '×':
        result = prev * current;
        break;
      case '÷':
        result = prev / current;
        break;
      default:
        return;
    }

    setCurrentValue(String(result));
    setPreviousValue(null);
    setOperator(null);
  };

  const handleClearClick = () => {
    setPreviousValue(null);
    setCurrentValue('0');
    setOperator(null);
  };

  // --- ОТОБРАЖЕНИЕ (JSX) ---

  const buttons = [
    ['C', '±', '%', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '−'],
    ['1', '2', '3', '+'],
    ['0', '.', '='],
  ];

  const getButtonAction = (btn) => {
    const actions = {
      C: handleClearClick,
      '.': handleDotClick,
      '=': handleEqualsClick,
      '+': () => handleOperatorClick('+'),
      '−': () => handleOperatorClick('−'),
      '×': () => handleOperatorClick('×'),
      '÷': () => handleOperatorClick('÷'),
    };
    return actions[btn] || (() => handleDigitClick(btn));
  };

  return (
    <div className="calculator-wrapper">
      <div className="calculator">
        <div className="display">{currentValue}</div>
        <div className="buttons">
          {buttons.flat().map((btn) => (
            <button
              key={btn}
              onClick={getButtonAction(btn)}
              className={
                '0123456789.'.includes(btn)
                  ? 'button-digit' 
                  : btn === '='
                  ? 'button-equals' 
                  : 'button-operator' 
              }
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
