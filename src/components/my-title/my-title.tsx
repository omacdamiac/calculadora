import { Component, Host, State, h } from '@stencil/core';

@Component({
  tag: 'my-title',
  styleUrl: 'my-title.scss',
  shadow: true,
})
export class MyTitle {
  @State() title: string = '';
  render() {
    return (
      <Host>
        <h2>{ this.title }</h2>
      </Host>
    );
  }
}
