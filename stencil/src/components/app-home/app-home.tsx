import {Component, h, Prop} from '@stencil/core';

@Component({
  tag: 'app-home',
  styleUrl: 'app-home.css',
  shadow: true,
})
export class AppHome {
  @Prop() aNumber = 42;
  @Prop() aString = 'this is my default value';

  render() {
    return (
      <div class="app-home">
        <div>The number is {this.aNumber} and the string is {this.aString}</div>
      </div>
    );
  }
}
