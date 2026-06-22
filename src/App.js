import logo from "./logo.svg";
import "./App.css";
import Toolbar from "./Toolbar";
import { useState } from "react";
import Form from "./Form";
import Gallery from "./Gallery";
import Person from "./Person";

function handleClick() {
  alert("You clicked to button");
}

function handleClickParam(data) {
  alert("Data is " + data);
}

function onPlay() {
  alert("You clicked to Play");
}

function onUpload() {
  alert("You uploaded image");
}

function onChangeStatus(status) {
  alert("Current status is " + status);
}

// function App() {
//   return (
//     <div>
//       {/* <button onClick={handleClick} >Click me </button> */}
//       {/* <button onClick={()=>{
//         handleClick();
//       }} >Click me </button> */}

//       {/* <button onClick={()=>{
//         handleClickParam(1000);
//       }}>Click Me</button> */}

//       <Toolbar
//       onPlayMovie={onPlay}
//       onUploadImage={onUpload}
//       onChangeStatus={onChangeStatus}

//       />

//     </div>
//   );
// }

// A component's memory
// function App() {
//   let counter2 = 0;

//   // const handleIncrease=()=>{
//   //   counter++;
//   //   console.log(counter);
//   // }

//   console.log("Component rendered");

//   const [counter, setCounter] = useState(0);

//   const handleIncrease = () => {
//     setCounter(counter + 1);
//     counter2++;
//   };

//   return (
//     <div>
//       <h1>Counter1 : {counter}</h1>
//       <button onClick={handleIncrease}>Increase</button>
//     </div>
//   );
// }

function App() {
  return (
    <div>
      {/* <Form /> */}
      {/* <Gallery /> */}
      <Person />
    </div>
  );
}

export default App;
