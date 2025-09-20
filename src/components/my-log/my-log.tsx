import { Component, Host, Prop, h } from '@stencil/core';

@Component({
  tag: 'my-log',
  styleUrl: 'my-log.scss',
  shadow: true,
})
export class MyLog {
  @Prop() log: string[];
  render() {
    return (
      <Host>
        <div class="log">
          <h3>Registro</h3>
          <ul>
            {this.log.map(entry => (
              <li>{entry}</li>
              
            )
            )}
          </ul>
        </div>
      </Host>
    );
  }
}
