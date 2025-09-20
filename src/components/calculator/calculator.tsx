import { Component, h, State } from '@stencil/core';

@Component({
  tag: 'my-calculator',
  styleUrl: 'calculator.scss',
  shadow: true,
})
export class Calculator {
  @State() currentInput: string = '';
  @State() result: string = '';
  @State() log: string[] = [];

  handleClick(value: string) {
    this.currentInput += value;
  }

  clear() {
    this.currentInput = '';
    this.result = '';
  }

  backspace() {
    this.currentInput = this.currentInput.slice(0, -1);
  }

  calculate() {
    try {
      // ⚠️ eval() se usa solo como demo, mejor usar un parser en producción
      const res = eval(this.currentInput);
      this.result = res;
      this.log = [...this.log, `${this.currentInput} = ${res}`];
      this.currentInput = res.toString();
    } catch (err) {
      this.result = 'Error';
    }
  }

  render() {
    return (
      <div class="calculator">
        {/* Display */}
        <div class="display">
          <div class="operation">{this.currentInput || '0'}</div>
          <div class="result">{this.result}</div>
        </div>

        {/* Botones */}
        <div class="buttons">
          <button onClick={() => this.clear()}>C</button>
          <button onClick={() => this.backspace()}>⌫</button>
          <button onClick={() => this.handleClick('/')}>÷</button>
          <button onClick={() => this.handleClick('*')}>×</button>

          <button onClick={() => this.handleClick('7')}>7</button>
          <button onClick={() => this.handleClick('8')}>8</button>
          <button onClick={() => this.handleClick('9')}>9</button>
          <button onClick={() => this.handleClick('-')}>−</button>

          <button onClick={() => this.handleClick('4')}>4</button>
          <button onClick={() => this.handleClick('5')}>5</button>
          <button onClick={() => this.handleClick('6')}>6</button>
          <button onClick={() => this.handleClick('+')}>+</button>

          <button onClick={() => this.handleClick('1')}>1</button>
          <button onClick={() => this.handleClick('2')}>2</button>
          <button onClick={() => this.handleClick('3')}>3</button>
          <button onClick={() => this.calculate()}>=</button>

          <button class="zero" onClick={() => this.handleClick('0')}>0</button>
          <button onClick={() => this.handleClick('.')}>.</button>
        </div>

        {/* Panel Log */}
        <div class="log">
          <h3>Historial</h3>
          <ul>
            {this.log.map(entry => (
              <li>{entry}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  }
}
