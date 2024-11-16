import PropTypes from "prop-types";

function ListBox({ list, onItemChecked }) {
  return (
    <ul className="list-box">
      {list.map((ele, index) => (
        <li key={index} onClick={(e) => onItemChecked(e, list, index)}>
          <input type="checkbox" />
          {ele}
        </li>
      ))}
    </ul>
  );
}

ListBox.propTypes = {
  list: PropTypes.array,
  onItemChecked: PropTypes.func,
};

export default ListBox;
