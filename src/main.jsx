import { createRoot } from "react-dom/client";
import { store } from "./store.js";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { FruitList } from "./FruitList.jsx";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <FruitList />
    <hr></hr>
    <App />
  </Provider>
);
