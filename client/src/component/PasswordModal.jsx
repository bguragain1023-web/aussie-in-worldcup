import { useState } from "react";

export const PasswordModal = ({ onSuccess, onClose, onError }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (!email.trim() || !password.trim()) return;
    onSuccess(email, password);
  };

  return (
    <div className="modal-overlay   ">
      <h5>Admin Access</h5>
      <div className="modal-box">
        <p className="modal-sub">Login to continue :</p>

        <div className="input-error">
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
          <span>Demo login = demo@worldcup.com / worldcup2026 </span>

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
