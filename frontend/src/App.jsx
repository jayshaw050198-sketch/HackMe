import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin =async (e) => {
    e.preventDefault();

    if (!username) {
      setMessage("⚠ ENTER ALL CREDENTIALS");
      return;
    }

     const Res = await axios.post("https://frontend-iota-khaki-23.vercel.app/login", {
      Username: username,
    });

    const Message = Res.data.Message;
    if (Message === "Done") {
      return alert("You Crake The Username And Password");
    }
  };

  const login = async () => {
   
  };

  return (
    <div className="hacker-page">
      {/* Animated background */}
      <div className="grid-bg"></div>
      <div className="scanlines"></div>
      <div className="particles"></div>

      {/* Top navbar */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-bracket">[</span> NEXUS
          <span className="logo-bracket">]</span>
        </div>

        <div className="nav-status">
          <span className="status-dot"></span>
          SYSTEM ONLINE
        </div>
      </nav>

      {/* Main content */}
      <main className="main-container">
        <div className="side-text left-side">
          <p>SYS_BOOT_SEQUENCE</p>
          <p>INITIALIZING...</p>
          <p>ENCRYPTION: AES-256</p>
          <p>NETWORK: SECURE</p>
          <p className="red-text">AUTH_REQUIRED</p>
        </div>

        <div className="login-card">
          <div className="card-top">
            <span>TERMINAL_01</span>
            <span className="live">● LIVE</span>
          </div>

          <div className="glitch-title" data-text="ACCESS TERMINAL">
            ACCESS TERMINAL
          </div>

          <p className="subtitle">// IDENTITY VERIFICATION REQUIRED</p>

          <div className="terminal-line">
            <span>&gt;</span> Establishing secure connection...
            <span className="cursor">_</span>
          </div>

          <form onSubmit={handleLogin}>
            <label>USER IDENTIFIER</label>

            <div className="input-box">
              <span className="input-icon">&gt;_</span>
              <input
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
              />
            </div>

            <label>ACCESS KEY</label>

            <div className="input-box">
              <span className="input-icon">#</span>
            </div>

            <div className="security-row">
              <span>● ENCRYPTED SESSION</span>
              <span>256-BIT</span>
            </div>

            <button type="submit">
              <span>{loading ? "VERIFYING..." : "INITIALIZE LOGIN"}</span>
              <span className="button-arrow">{loading ? "◌" : "→"}</span>
            </button>

            {message && <div className="message">{message}</div>}
          </form>

          <div className="card-footer">
            <span>NO UNAUTHORIZED ACCESS</span>
            <span>v2.08.6</span>
          </div>
        </div>

        <div className="side-text right-side">
          <p>IP_TRACKING: OFF</p>
          <p>FIREWALL: ACTIVE</p>
          <p>PORT: 443</p>
          <p>NODE: UNKNOWN</p>
          <p className="red-text">AWAITING INPUT_</p>
        </div>
      </main>

      {/* Bottom bar */}
      <footer className="footer">
        <span>© NEXUS SYSTEMS</span>
        <span className="footer-center">
          THE SYSTEM IS WATCHING<span className="cursor">_</span>
        </span>
        <span>SECURE TERMINAL v2.0</span>
      </footer>
    </div>
  );
}

export default App;
