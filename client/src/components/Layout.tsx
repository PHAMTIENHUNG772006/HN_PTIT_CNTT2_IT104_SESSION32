import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

interface ThemeState {
  isDarkMode: boolean;
  color: string;
}

export default function Layout() {
  const { isDarkMode, color, textColor } = useSelector((state: { theme: ThemeState }) => state.theme);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch({ type: "changeLight" });
  };

  return (
    <div>
      <div
        style={{
          backgroundColor: color,
          color: textColor,
          width: "200px",
          height: "200px",
          border: "1px solid #333",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <label>
          <input
            type="checkbox"
            checked={isDarkMode}
            onChange={handleToggle}
          />
          {isDarkMode ? "Tối" : "Sáng"}
        </label>
      </div>
    </div>
  );
}