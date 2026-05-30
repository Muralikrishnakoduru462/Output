import React, { useState } from "react";
import "./FormChipField.css";

export default function FormChipField({
  label,
  items,
  onRemove,
  onAdd,
  placeholder,
}) {
  const [inputValue, setInputValue] = useState("");

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (inputValue.trim()) {
        onAdd(inputValue.trim());
        setInputValue("");
      }
    }
  };

  return (
    <div className="field-layout-box">
      <label className="input-field-label">{label}</label>
      <div className="multi-select-token-container">
        {items.map((item) => (
          <span key={item} className="value-capsule-chip">
            {item}
            <button
              type="button"
              onClick={() => onRemove(item)}
              className="token-delete-trigger"
              title={`Remove ${item}`}
            >
              ×
            </button>
          </span>
        ))}
        <input
          type="text"
          className="chip-inline-input"
          placeholder={items.length === 0 ? placeholder : ""}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <span className="dropdown-arrow-indicator">▾</span>
      </div>
    </div>
  );
}
