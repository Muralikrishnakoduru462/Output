import React from "react";
import "./EmptySearchState.css";

export default function EmptySearchState() {
  return (
    <div className="empty-state-illustration-zone">
      <div className="vector-graphic-circle-frame">
        <span className="vector-center-icon">🔍</span>
      </div>
      <p className="empty-state-instructions-text">
        Search for criteria parameters to configure rules
      </p>
    </div>
  );
}
