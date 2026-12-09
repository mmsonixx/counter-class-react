import { Component } from "react";
// export const Counter = () => (
//   <>
//     <button>Додати</button>
//     <p>0</p>
//     <button>Відняти</button>
//   </>
// );

export class Counter extends Component {
  constructor() {
     super();
    this.state = {};
   
  }
  render() {
    console.log(this.props);
    const {test} = this.props;
    return (
      <>
        <button>Додати</button>
        <p>0</p>
        <button>Відняти</button>
        <p>{test}</p>
      </>
    );
  }
}
