import { useState } from "react";

export const PasswordModal = ({ onSuccess, onClose, onError }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (!email.trim() || !password.trim()) return;
    onSuccess(email, password);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h5 className="modal-title">Please login</h5>
        <p className="modal-sub">Login to continue</p>

        <div className="modal-fields">
          <input
            type="email"
            className="modal-input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            autoFocus
          />
          <input
            type="password"
            className="modal-input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />
          <span className="modal-hint">
            Demo login = demo@worldcup.com / demo123
          </span>

          {onError && <p className="modal-error">{onError}</p>}
        </div>

        <div className="modal-buttons">
          <button className="modal-cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="modal-submit" onClick={handleSubmit}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
};
