import PropTypes from "prop-types";

function ListBox({ list, onChange, checkedItems }) {
  return (
    <ul className="list-box">
      {list.map((ele, index) => (
        <li key={index}>
          <input
          id={`checkbox${index}`}
            type="checkbox"
            onChange={() => onChange(index)}
            checked={checkedItems.has(ele)}
          />
          {ele}
        </li>
      ))}
    </ul>
  );
}

ListBox.propTypes = {
  list: PropTypes.array,
  onChange: PropTypes.func,
  checkedItems: PropTypes.objectOf(PropTypes.string),
};

export default ListBox;
