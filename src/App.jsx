import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./cousterSlice";
import "./App.css";

function App() {
  const count = useSelector((state) => state.counter.value);
  const invokeReducer = useDispatch();
  return (
    <>
      Count: {count} <br></br>
      <input
        type="button"
        onClick={() => invokeReducer(increment())}
        value="Increment"
      />
      <input
        type="button"
        onClick={() => invokeReducer(decrement())}
        value="Decrement"
      />
    </>
  );
}

export default App;
