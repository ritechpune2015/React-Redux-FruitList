import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addFruit, removeFruit } from "./fruitSlice";
export function FruitList() {
  const [fruitname, setFruitName] = useState("");
  const fruits = useSelector((state) => state.fruits.fruititems);
  const dispatch = useDispatch();
  const handleClick = () => {
    console.log(fruitname);
    dispatch(addFruit(fruitname));
    setFruitName("");
  };
  const deleteItem = (item) => {
    dispatch(removeFruit(item));
  };
  return (
    <>
      <h2> Fruit List </h2>
      <input
        placeholder="Fruit Name"
        value={fruitname}
        onChange={(e) => setFruitName(e.target.value)}
      />
      <button type="button" onClick={handleClick}>
        Add
      </button>
      <ul>
        {fruits.map((item) => (
          <li key={item}>
            {item}{" "}
            <button type="delete" onClick={() => deleteItem(item)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
