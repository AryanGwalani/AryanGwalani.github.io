// styles is a prop
import React from "react";
const Button = ({ styles, text, icon }) => {
  const classNames = `font-poppins font-medium text-[12px] outline-none ${styles ?? ''}`

  return (
    icon ? (
      <button
        type="button"
        className={classNames}
      >
        {React.createElement(icon)}&nbsp;{text}
      </button>
    ) : (
      <button
        type="button"
        className={classNames}
      >
        {text}
      </button>
    )
  )
};

export default Button;
