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
  const [checkedItem, setCheckedItems] = useState([]);

  function shiftToRight() {
    setRightList([...rightList, ...leftList]);
    setLeftList([]);
    setCheckedItems([]);
  }

  function shiftToLeft() {
    setLeftList([...leftList, ...rightList]);
    setRightList([]);
    setCheckedItems([]);
  }

  function shiftCheckedItemsToLeft() {
    const [newLeftList, newRightList] = manageCheckList(leftList, rightList);
    setRightList([...newRightList]);
    setLeftList([...newLeftList]);
    setCheckedItems([]);
  }

  function shiftCheckedItemsToRight() {
    const [newRightList, newLeftList] = manageCheckList(rightList, leftList);
    setRightList([...newRightList]);
    setLeftList([...newLeftList]);
    setCheckedItems([]);
  }

  function manageCheckList(moveToList, moveFromList) {
    let newMoveToList = moveToList;
    let newMoveFromList = moveFromList;
    checkedItem.forEach((item) => {
      if (newMoveToList.indexOf(item[1]) === -1) {
        newMoveToList.push(item[1]);
        item[0].children[0].checked = false;
      }
      let index = newMoveFromList.indexOf(item[1]);
      if (index !== -1) {
        newMoveFromList.splice(index, 1);
      }
    });

    return [newMoveToList, newMoveFromList];
  }

  function itemChecked(e, list, index) {
    let isChecked = e.target.children[0].checked;
    if (isChecked) {
      e.target.children[0].checked = false;
      let newCheckedItem = checkedItem.filter(
        (item) => item[1] !== list[index]
      );
      setCheckedItems(newCheckedItem);
    } else {
      e.target.children[0].checked = true;
      if (checkedItem.indexOf(list[index]) === -1) {
        let newCheckedList = [...checkedItem, [e.target, list[index]]];
        setCheckedItems(newCheckedList);
      }
    }
  }

  function isButtonDisabled(list) {
    if (checkedItem.length === 0) {
      return true;
    }
    let disabled = false;
    checkedItem.forEach((item) => {
      if (item[0].children[0].checked && list.indexOf(item[1]) !== -1) {
        disabled = true;
      }
    });

    return disabled;
  }

  return (
    <div className="container">
      <ListBox list={leftList} onItemChecked={itemChecked} />
      <div className="buttons-div">
        <Button
          onClick={shiftToRight}
          label=">>"
          disabled={leftList.length === 0}
        />
        <Button
          onClick={shiftCheckedItemsToRight}
          disabled={isButtonDisabled(rightList)}
          label=">"
        />
        <Button
          onClick={shiftCheckedItemsToLeft}
          label="<"
          disabled={isButtonDisabled(leftList)}
        />
        <Button
          onClick={shiftToLeft}
          label="<<"
          disabled={rightList.length === 0}
        />
      </div>
      <ListBox list={rightList} onItemChecked={itemChecked} />
    </div>
  );
}

export default App;
