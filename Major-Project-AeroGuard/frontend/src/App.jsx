import { useEffect, useMemo, useState } from "react";
import {
  Activity, AlertCircle, ArrowRight, CheckCircle2, ChevronRight,
  ClipboardList, Cloud, Plane, RotateCcw, Shield, ShieldCheck,
  Sparkles, Terminal, Wifi, X
} from "lucide-react";

const API_BASE = (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000").replace(/\/$/, "");
const MIN_CHARS = 10;

const examples = [
  {
    label: "Communication issue",
    text: "During the final approach, the aircraft experienced a sudden loss of communication with air traffic control. The flight crew attempted to restore communication and followed the appropriate procedures."
  },
  {
    label: "Weather encounter",
    text: "While cruising at altitude, the flight encountered unexpected turbulence and the crew requested a revised route from air traffic control."
  },
  {
    label: "Aircraft equipment",
    text: "The crew noticed an abnormal indication on an aircraft system during taxi and stopped the aircraft to investigate the issue before departure."
  }
];

function App() {
  const [narrative, setNarrative] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [apiStatus, setApiStatus] = useState("checking");
  const [lastChecked, setLastChecked] = useState("");

  const count = narrative.length;
  const canSubmit = narrative.trim().length >= MIN_CHARS && !loading;

  useEffect(() => {
    let active = true;
    async function checkHealth() {
      try {
        const response = await fetch(`${API_BASE}/health`);
        if (!response.ok) throw new Error("API health check failed");
        const data = await response.json();
        if (active) {
          setApiStatus(data.model_loaded ? "online" : "degraded");
          setLastChecked(new Date().toLocaleTimeString());
        }
      } catch {
        if (active) setApiStatus("offline");
      }
    }
    checkHealth();
    const timer = setInterval(checkHealth, 30000);
    return () => { active = false; clearInterval(timer); };
  }, []);

  const statusText = useMemo(() => ({
    checking: "Checking API",
    online: "API connected",
    degraded: "Model unavailable",
    offline: "API offline"
  }[apiStatus]), [apiStatus]);

  async function classifyIncident(event) {
    event.preventDefault();
    setError("");
    setResult(null);
    if (narrative.trim().length < MIN_CHARS) {
      setError(`Please enter at least ${MIN_CHARS} characters.`);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ narrative: narrative.trim() })
      });
      const data = await response.json();
      if (!response.ok) {
        const detail = Array.isArray(data.detail)
          ? data.detail.map(item => item.msg).join("; ")
          : (data.detail || "Prediction request failed.");
        throw new Error(detail);
      }
      setResult(data);
    } catch (err) {
      setError(err.message || "Could not reach AeroGuard API. Check that the backend is running.");
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setNarrative("");
    setResult(null);
    setError("");
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Shield size={23} strokeWidth={2.2} /></div>
          <div><div className="brand-name">AERO<span>GUARD</span></div><div className="brand-sub">AVIATION SAFETY INTELLIGENCE</div></div>
        </div>

        <div className="side-label">WORKSPACE</div>
        <div className="nav-item active"><Activity size={17}/><span>Incident classifier</span><ChevronRight size={15} className="nav-chevron"/></div>
        <div className="nav-item muted"><ClipboardList size={17}/><span>Classification guide</span></div>

        <div className="sidebar-bottom">
          <div className="sidebar-shield"><ShieldCheck size={19}/></div>
          <div className="side-note-title">Research prototype</div>
          <p>AI-assisted classification of aviation safety narratives.</p>
          <div className="side-version">AEROGUARD · VERSION 1.0</div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Workspace <ChevronRight size={14}/> <strong>Incident classifier</strong></div>
          <div className={`api-pill ${apiStatus}`}><span className="status-dot"/>{statusText}</div>
        </header>

        <div className="content-wrap">
          <section className="hero">
            <div className="eyebrow"><span className="eyebrow-line"/> AI-POWERED AVIATION SAFETY</div>
            <h1>Understand the incident.<br/><span>Strengthen the response.</span></h1>
            <p className="hero-copy">Analyze aviation safety narratives and identify the most likely primary problem category using the AeroGuard machine learning model.</p>
            <div className="hero-meta">
              <span><ShieldCheck size={15}/> 18 classification categories</span>
              <span><Activity size={15}/> TF-IDF + Logistic Regression</span>
              <span><Cloud size={15}/> Local API connection</span>
            </div>
          </section>

          <section className="workspace-grid">
            <div className="panel input-panel">
              <div className="panel-heading">
                <div className="panel-icon"><ClipboardList size={18}/></div>
                <div><h2>Incident narrative</h2><p>Enter the narrative you want AeroGuard to classify.</p></div>
              </div>

              <form onSubmit={classifyIncident}>
                <div className="field-top">
                  <label htmlFor="narrative">REPORT NARRATIVE</label>
                  <span className={count > 0 && count < MIN_CHARS ? "count warn" : "count"}>{count.toLocaleString()} characters</span>
                </div>
                <textarea
                  id="narrative"
                  value={narrative}
                  onChange={(e) => { setNarrative(e.target.value); setError(""); setResult(null); }}
                  placeholder="Describe what happened during the flight, ground operation, communication, equipment event, or other aviation incident..."
                  rows={10}
                />
                <div className="field-hint"><span>Minimum {MIN_CHARS} characters</span><span>Do not include personal or sensitive information.</span></div>

                <div className="examples">
                  <div className="examples-label">TRY A SAMPLE</div>
                  <div className="example-chips">
                    {examples.map((item) => <button type="button" key={item.label} onClick={() => {setNarrative(item.text);setResult(null);setError("");}}>{item.label}<ArrowRight size={13}/></button>)}
                  </div>
                </div>

                {error && <div className="alert error"><AlertCircle size={17}/><span>{error}</span></div>}

                <div className="form-actions">
                  <button className="btn-secondary" type="button" onClick={resetForm} disabled={loading}><RotateCcw size={16}/> Clear</button>
                  <button className="btn-primary" type="submit" disabled={!canSubmit}>
                    {loading ? <><span className="spinner"/> Analyzing narrative...</> : <>Classify incident <ArrowRight size={17}/></>}
                  </button>
                </div>
              </form>
            </div>

            <div className="panel result-panel">
              <div className="panel-heading">
                <div className="panel-icon result-icon"><Sparkles size={18}/></div>
                <div><h2>Classification result</h2><p>Predicted primary problem category.</p></div>
              </div>

              {!result && !loading && (
                <div className="empty-result">
                  <div className="radar">
                    <div className="radar-ring ring-one"/><div className="radar-ring ring-two"/><div className="radar-core"><Plane size={25}/></div>
                  </div>
                  <h3>Awaiting analysis</h3>
                  <p>Your classification result will appear here after you submit an incident narrative.</p>
                  <div className="empty-divider"/>
                  <div className="result-detail"><span>MODEL</span><strong>Logistic Regression</strong></div>
                  <div className="result-detail"><span>OUTPUT</span><strong>Primary problem category</strong></div>
                </div>
              )}

              {loading && <div className="loading-result"><div className="loading-orbit"><div/></div><h3>Analyzing narrative</h3><p>Transforming text and generating a category prediction...</p></div>}

              {result && !loading && (
                <div className="success-result">
                  <div className="success-mark"><CheckCircle2 size={22}/></div>
                  <div className="result-overline">PREDICTED CATEGORY</div>
                  <div className="category-name">{result.predicted_category}</div>
                  <div className="result-success-note">AeroGuard completed the classification request.</div>
                  <div className="result-divider"/>
                  <div className="result-detail"><span>MODEL</span><strong>{result.model}</strong></div>
                  <div className="result-detail"><span>STATUS</span><strong className="green-text">Prediction successful</strong></div>
                  <button className="again-button" onClick={resetForm}>Classify another narrative <ArrowRight size={15}/></button>
                </div>
              )}

              <div className="result-foot"><span className="tiny-pulse"/>{apiStatus === "online" ? "Connected to local AeroGuard API" : statusText}{lastChecked && <span className="checked-time">Checked {lastChecked}</span>}</div>
            </div>
          </section>

          <section className="bottom-strip">
            <div className="bottom-item"><div className="bottom-icon"><Wifi size={17}/></div><div><strong>Live API connection</strong><span>FastAPI prediction service</span></div></div>
            <div className="bottom-item"><div className="bottom-icon"><ShieldCheck size={17}/></div><div><strong>18 target categories</strong><span>ASRS primary problem labels</span></div></div>
            <div className="bottom-item"><div className="bottom-icon"><Terminal size={17}/></div><div><strong>Research evaluation</strong><span>Held-out test Macro F1: 0.3811</span></div></div>
          </section>

          <footer className="footer"><span>© 2026 AeroGuard · Aviation Safety Intelligence</span><span>Research prototype · Not for operational flight decisions</span></footer>
        </div>
      </main>
    </div>
  );
}

export default App;
