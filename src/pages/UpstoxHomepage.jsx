import { useMemo } from "react";
import { useLocation, Link } from "react-router-dom";
import "./UpstoxHomepage.css";

function UpstoxHomepage() {
  const location = useLocation();
  const upstoxData = useMemo(() => {
    if (location.state?.upstoxData) {
      return location.state.upstoxData;
    }

    const stored = localStorage.getItem("upstoxData");
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return null;
      }
    }

    return null;
  }, [location.state]);

  const profileFields = [
    { label: "Broker", value: upstoxData?.broker },
    { label: "Email", value: upstoxData?.email },
    { label: "User ID", value: upstoxData?.user_id },
    { label: "User Name", value: upstoxData?.user_name },
    { label: "User Type", value: upstoxData?.user_type },
    { label: "Active", value: upstoxData?.is_active?.toString() ?? "" },
  ];

  const listFields = [
    {
      label: "Exchanges",
      values: Array.isArray(upstoxData?.exchanges)
        ? upstoxData.exchanges
        : upstoxData?.exchanges
          ? [upstoxData.exchanges]
          : [],
    },
    {
      label: "Order Types",
      values: Array.isArray(upstoxData?.order_types)
        ? upstoxData.order_types
        : upstoxData?.order_types
          ? [upstoxData.order_types]
          : [],
    },
    {
      label: "Products",
      values: Array.isArray(upstoxData?.products)
        ? upstoxData.products
        : upstoxData?.products
          ? [upstoxData.products]
          : [],
    },
  ];

  return (
    <div className="upstox-page">
      <div className="upstox-header">
        <div>
          <h1>Upstox Dashboard</h1>
          <p>Manage your account and view portfolio details.</p>
        </div>

        <Link to="/portfolio" className="upstox-action-link">
          View Portfolio →
        </Link>
      </div>

      {upstoxData ? (
        <>
          <div className="upstox-summary-grid">
            <div className="upstox-summary-card">
              <span className="summary-label">Account</span>
              <span className="summary-value">
                {upstoxData.user_name || "—"}
              </span>
            </div>
            <div className="upstox-summary-card">
              <span className="summary-label">Broker</span>
              <span className="summary-value">{upstoxData.broker || "—"}</span>
            </div>
            <div className="upstox-summary-card">
              <span className="summary-label">Status</span>
              <span className="summary-value">
                {upstoxData.is_active ? "Active" : "Inactive"}
              </span>
            </div>
          </div>

          <div className="upstox-section">
            <div className="upstox-section-header">
              <h2>Profile Details</h2>
            </div>
            <div className="upstox-detail-grid">
              {profileFields.map(({ label, value }) => (
                <div key={label} className="upstox-detail-row">
                  <span className="upstox-detail-label">{label}</span>
                  <span className="upstox-detail-value">
                    {value || "Not available"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="upstox-section">
            <div className="upstox-section-header">
              <h2>Trading Access</h2>
            </div>
            <div className="upstox-tags">
              {listFields.map(({ label, values }) => (
                <div key={label} className="upstox-tag-group">
                  <span className="upstox-tag-label">{label}</span>
                  <div className="upstox-badges">
                    {values.length > 0 ? (
                      values.map((value) => (
                        <span
                          key={`${label}-${value}`}
                          className="upstox-badge"
                        >
                          {value}
                        </span>
                      ))
                    ) : (
                      <span className="upstox-missing">Not available</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="upstox-empty">No Upstox account data available.</div>
      )}

      <div className="upstox-footer">
        <Link to="/login" className="upstox-back-link">
          ← Return to Login
        </Link>
      </div>
    </div>
  );
}

export default UpstoxHomepage;
