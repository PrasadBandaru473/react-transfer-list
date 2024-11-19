import { useState } from "react";
import ListBox from "./ListBox";
import Button from "./Button";

function App() {
  const [leftList, setLeftList] = useState([
    "USA",
    "UAE",
    "India",
    "Australia",
    "Canada",
  ]);
  const [rightList, setRightList] = useState([]);
  const [leftCheckedItems, setLeftCheckedItems] = useState(new Set());
  const [rightCheckedItems, setRightCheckedItems] = useState(new Set());

  function shiftToRight() {
    setRightList([...rightList, ...leftList]);
    setLeftList([]);
    setLeftCheckedItems(new Set());
  }

  function shiftToLeft() {
    setLeftList([...leftList, ...rightList]);
    setRightList([]);
    setRightCheckedItems(new Set());
  }

  function shiftCheckedItemsToLeft() {
    const newLeftList = [...leftList, ...rightCheckedItems];
    setLeftList([...newLeftList]);
    const newRightList = rightList.filter((ele) => !rightCheckedItems.has(ele));
    setRightList([...newRightList]);
    setRightCheckedItems(new Set());
  }

  function shiftCheckedItemsToRight() {
    const newRightList = [...rightList, ...leftCheckedItems];
    setRightList([...newRightList]);
    const newLeftList = leftList.filter((ele) => !leftCheckedItems.has(ele));
    setLeftList([...newLeftList]);
    setLeftCheckedItems(new Set());
  }

  function handleClick(list, checkedItems, setCheckedItems, index) {
    const newCheckeditem = new Set(checkedItems);
    if (newCheckeditem.has(list[index])) {
      newCheckeditem.delete(list[index]);
    } else {
      newCheckeditem.add(list[index]);
    }
    setCheckedItems(new Set(newCheckeditem));
  }

  return (
    <div className="container">
      <ListBox
        list={leftList}
        onChange={(index) =>
          handleClick(leftList, leftCheckedItems, setLeftCheckedItems, index)
        }
        checkedItems={new Set(leftCheckedItems)}
      />
      <div className="buttons-div">
        <Button
          onClick={shiftToRight}
          label=">>"
          disabled={leftList.length === 0}
        />
        <Button
          onClick={shiftCheckedItemsToRight}
          disabled={leftCheckedItems.size === 0}
          label=">"
        />
        <Button
          onClick={shiftCheckedItemsToLeft}
          label="<"
          disabled={rightCheckedItems.size === 0}
        />
        <Button
          onClick={shiftToLeft}
          label="<<"
          disabled={rightList.length === 0}
        />
      </div>
      <ListBox
        list={rightList}
        onChange={(index) =>
          handleClick(rightList, rightCheckedItems, setRightCheckedItems, index)
        }
        checkedItems={new Set(rightCheckedItems)}
      />
    </div>
  );
}

export default App;
