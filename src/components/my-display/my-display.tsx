import { Component, Host, Prop, h } from '@stencil/core';

@Component({
  tag: 'my-display',
  styleUrl: 'my-display.scss',
  shadow: true,
})
export class MyDisplay {
  @Prop() currentInput: string = '';
  @Prop() result: string = '';
  
  render() {
    return (
      <Host>
        <div class="display">
          <div class="operation">{this.currentInput || '0'}</div>
          <div class="result">{this.result}</div>
        </div>
      </Host>
    );
  }
}
