import { Component } from "react";
// export const Counter = () => (
//   <>
//     <button>Додати</button>
//     <p>0</p>
//     <button>Відняти</button>
//   </>
// );

export class Counter extends Component {
  // constructor() {
  //    super();
  //   this.state = {
  // counter: 0
  // };
  // } constructor в реакті створювати не обов'язково,  можна коротко прописати state = {}, реакт сам створить конструктор під копотом і запише в нього цей state.
  state = {
    counter: 0,
    test: true,
  };

  addCount = (event) => {
    // this.setState({ counter: 5 }); передаємо об'ект якщо ми оновлюємо ключ на нове значення при цьому нам не потрібно шукати нове значення від поточного стану
    // this.setState((currentState) => {
    //   console.log(currentState.counter);
    //   const result = currentState.counter + 1;
    //   return {
    //     counter: result,
    //   };
    // });
    this.setState((currentState) => ({
      counter: currentState.counter + 1,
    }));
  };

  disCount = (event) => {
    this.setState((prevState) => ({
      counter: prevState.counter - 1,
    }));
  };

  render() {
    console.log(this.props);
    const { test } = this.props;
    return (
      <>
        <button type="button" onClick={this.addCount}>
          Додати
        </button>
        <p>{this.state.counter}</p>
        <button type="button" onClick={this.disCount}>
          Відняти
        </button>
        <p>{test}</p>
      </>
    );
  }
}
