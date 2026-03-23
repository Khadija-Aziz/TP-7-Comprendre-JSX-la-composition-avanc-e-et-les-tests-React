import React, { useState } from "react";

const MonFilterList = ({ items, children }) => {
  const [filter, setFilter] = useState("");

  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Filter items..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      {children(filteredItems)}
    </div>
  );
};
export default MonFilterList;