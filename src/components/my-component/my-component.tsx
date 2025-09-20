import { Component, Event, EventEmitter, Prop, State, h } from '@stencil/core';
// import { format } from '../../utils/utils';

@Component({
  tag: 'my-component',
  styleUrl: 'my-component.scss',
  shadow: true,
})
export class MyComponent {
  @Prop() title: string = '';
  @State() currentInput: string = '';
  @State() result: string = '';
  @State() log: string[] = [];
  @Event() miEvento: EventEmitter<any>;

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

  operation() {
    try {
      const res = eval(this.currentInput);
      this.result = res;
      this.log = [...this.log, `${this.currentInput} = ${res}`];
      this.currentInput = res.toString();
    } catch (err) {
      this.result = 'Error';
    }
  }
numbers = [1,2,3,4,5,6,7,8,9,0]
  render() {
    return (
      <div class="calculator">
        <my-title title={'Prueba frontend'}></my-title>
        <my-display currentInput={this.currentInput} result={this.result}></my-display>
        <div class="buttons">
          <button class="reset" onClick={() => this.clear()}>C</button>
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
          
          <button class="equals" onClick={() => this.operation()}>=</button>
          <button class="zero" onClick={() => this.handleClick('0')}>
            0
          </button>
          <button onClick={() => this.handleClick('.')}>.</button>
        </div>
        <my-log log={this.log}></my-log>
      </div>
    );
  }
}
