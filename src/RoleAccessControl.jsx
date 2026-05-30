import React, { useState } from "react";
import FormChipField from "./components/FormChipField";
import EmptySearchState from "./components/EmptySearchState";
import AccessResultsTable from "./components/AccessResultsTable";
import "./RoleAccessControl.css";

const MASTER_ACCESS_RULES = [
  {
    id: 1,
    category: "NRI",
    subCategory: "Address Update",
    fieldName: "Address",
    accessType: "No Access",
    maskingPattern: "XXXX XXXX XXXX XXXX",
  },
  {
    id: 2,
    category: "Corporate",
    subCategory: "Stop Check",
    fieldName: "Father Name",
    accessType: "No Access",
    maskingPattern: "XXXX XXXX XXXX",
  },
  {
    id: 3,
    category: "NRI",
    subCategory: "Address Update",
    fieldName: "Mother Name",
    accessType: "No Access",
    maskingPattern: "XXXX AAAA AAAA",
  },
  {
    id: 4,
    category: "Corporate",
    subCategory: "Stop Check",
    fieldName: "First Name",
    accessType: "No Access",
    maskingPattern: "AAAAAAAAAA",
  },
  {
    id: 5,
    category: "NRI",
    subCategory: "Address Update",
    fieldName: "Last Name",
    accessType: "No Access",
    maskingPattern: "XXXX AAAA AAAA",
  },
];

export default function RoleAccessControl() {
  const [role, setRole] = useState("Branch Manager");
  const [accessType, setAccessType] = useState("Field Level");

  const [categories, setCategories] = useState(["NRI", "Corporate"]);
  const [subCategories, setSubCategories] = useState([
    "Address Update",
    "Stop Check",
  ]);

  const [filteredResults, setFilteredResults] = useState([]);
  const [isSearched, setIsSearched] = useState(false);

  const handleRemoveCategory = (target) =>
    setCategories(categories.filter((c) => c !== target));
  const handleRemoveSubCategory = (target) =>
    setSubCategories(subCategories.filter((s) => s !== target));

  const handleAddCategory = (value) => {
    if (value && !categories.includes(value))
      setCategories([...categories, value]);
  };
  const handleAddSubCategory = (value) => {
    if (value && !subCategories.includes(value))
      setSubCategories([...subCategories, value]);
  };

  const handleSearch = () => {
    if (categories.length === 0 && subCategories.length === 0) {
      setFilteredResults([]);
      setIsSearched(true);
      return;
    }
    const matches = MASTER_ACCESS_RULES.filter((row) => {
      const matchesCategory = categories.some(
        (cat) => row.category.toLowerCase() === cat.toLowerCase(),
      );
      const matchesSubCategory = subCategories.some(
        (sub) => row.subCategory.toLowerCase() === sub.toLowerCase(),
      );
      return matchesCategory || matchesSubCategory;
    });
    setFilteredResults(matches);
    setIsSearched(true);
  };

  const handleClear = () => {
    setRole("");
    setAccessType("");
    setCategories([]);
    setSubCategories([]);
    setFilteredResults([]);
    setIsSearched(false);
  };

  return (
    <div className="app-container">
      <header className="global-top-header">
        <div className="header-left-cluster">
          <div className="brand-logo-container">
            <span className="brand-logo-text">Logo</span>
          </div>
        </div>

        <div className="header-center-search-block">
          <div className="global-search-wrapper">
            <span className="global-search-icon-left"></span>
            <div className="compact-dropdown-pill">Category ▾</div>
            <input
              type="text"
              className="global-search-input-with-pill"
              placeholder="Search..."
              readOnly
            />
            <span className="global-search-icon-right-trigger">🔍</span>
          </div>
        </div>

        <div className="header-right-action-cluster">
          <span className="header-action-icon-bell" title="Notifications">
            🔔
          </span>
          <div className="user-profile-avatar-badge" title="User Profile">
            <svg viewBox="0 0 24 24" className="profile-svg-icon">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5-4-8-4z" />
            </svg>
          </div>
        </div>
      </header>

      <div className="app-viewport-body">
        <aside className="side-navigation-rail">
          <div className="rail-icon">☰</div>
          <div className="rail-icon active-route">🛡️</div>
          <div className="rail-icon">👤</div>
          <div className="rail-icon">⚙️</div>
        </aside>

        <main className="main-canvas">
          <nav className="breadcrumb-bar">
            Home &gt; Admin &gt; Access Control
          </nav>
          <h1 className="view-title-heading">
            Maintain Role Level Access Control
          </h1>

          <section className="panel-card-container">
            <h3 className="panel-section-title-sub">Search Criteria</h3>

            <div className="parameter-form-grid">
              <div className="field-layout-box">
                <label className="input-field-label">Role *</label>
                <div className="search-field-wrapper">
                  <input
                    type="text"
                    className="text-input-element"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  />
                  <span className="input-search-decoration-icon">🔍</span>
                </div>
              </div>

              <div className="field-layout-box">
                <label className="input-field-label">
                  Access Control Type *
                </label>
                <select
                  className="dropdown-selector-element"
                  value={accessType}
                  onChange={(e) => setAccessType(e.target.value)}
                >
                  <option value="Field Level">Field Level</option>
                  <option value="Row Level">Row Level</option>
                </select>
              </div>

              <FormChipField
                label="Case Category"
                items={categories}
                onRemove={handleRemoveCategory}
                onAdd={handleAddCategory}
                placeholder="Type and enter..."
              />

              <div className="field-layout-box grid-row-stacked-line-2">
                <FormChipField
                  label="Case Sub-category"
                  items={subCategories}
                  onRemove={handleRemoveSubCategory}
                  onAdd={handleAddSubCategory}
                  placeholder="Type and enter..."
                />
              </div>
            </div>

            <div className="action-bar-row">
              <button
                type="button"
                className="secondary-action-btn"
                onClick={handleClear}
              >
                Clear
              </button>
              <button
                type="button"
                className="primary-action-btn"
                onClick={handleSearch}
              >
                Search
              </button>
            </div>
          </section>

          {isSearched ? (
            <AccessResultsTable data={filteredResults} />
          ) : (
            <EmptySearchState />
          )}
        </main>
      </div>
    </div>
  );
}
