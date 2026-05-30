import React from "react";
import "./AccessResultsTable.css";

export default function AccessResultsTable({ data }) {
  return (
    <section className="panel-card-container">
      <h2 className="panel-section-title">Access Controls</h2>
      <div className="table-responsive-wrapper">
        <table className="tabular-grid-structure">
          <thead>
            <tr>
              <th className="grid-header-cell-element">Case Category</th>
              <th className="grid-header-cell-element">Case Sub-category</th>
              <th className="grid-header-cell-element">Field Name</th>
              <th className="grid-header-cell-element">Access Type</th>
              <th className="grid-header-cell-element">Masking Pattern</th>
              <th className="grid-header-cell-element">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.id} className="grid-table-body-row-line">
                <td className="grid-body-cell-element">{row.category}</td>
                <td className="grid-body-cell-element">{row.subCategory}</td>
                <td className="grid-body-cell-element">{row.fieldName}</td>

                <td className="grid-body-cell-element">
                  <span className="access-text-normal">{row.accessType}</span>
                </td>

                <td className="grid-body-cell-element monospace-text">
                  {row.maskingPattern}
                </td>

                <td className="grid-body-cell-element">
                  <div className="actions-cell-flex">
                    <button
                      className="inline-action-modify-trigger"
                      title="View Details"
                    >
                      👁️
                    </button>
                    <button
                      className="inline-action-modify-trigger"
                      title="Edit Rule"
                    >
                      ✏️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
