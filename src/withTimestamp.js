import React from "react";

const withTimestamp = (WrappedComponent) => {
  return (props) => {
    const timestamp = new Date().toLocaleString();
    return <WrappedComponent {...props} timestamp={timestamp} />;
  };
};

export default withTimestamp;