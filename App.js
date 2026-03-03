import { useState, useEffect, useCallback } from "react";
import PORTFOLIO from "./portfolio";

const VERDICT_COLORS = {
  BULLISH: { text: "#4ade80", bg: "rgba(74,222,128,0.08)", border: "rgba(74,222,128,0.25)" },
  NEUTRAL: { text: "#fbbf24", bg: "rgba(251,191,36,0.08)", border: "rgba(251,191,36,0.25)" },
  BEARISH: { text: "#f87171", bg: "rgba(248,113,113,0.08)", border: "rgba(248,113,113,0.25)" },
};
const vc = (v) => VERDICT_COLORS[v] || VERDICT_COLORS.NEUTRAL;

function Dot({ color }) {
  return <span style={{ display:"inline-block", width:7, height:7, borderRadius:"50%", background:color, marginLeft:6, flexShrink:0 }} />;
}

function Spinner() {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", paddingTop:80, gap:20 }}>
      <div style={{ display:"flex", gap:8 }}>
        {[0,1,2,3].map(i => (
          <div key={i} style={{
            width:10, height:10, borderRadius:"50%",
            background:"linear-gradient(135deg, #f59e0b, #d97706)",
            animation:"bounce 1.1s ease-in-out infinite",
            animationDelay:`${i*0.18}s`
          }} />
        ))}
      </div>
      <p style={{ color:"#78716c", fontSize:13, letterSpacing:1, fontFamily:"'DM Mono', monospace" }}>
        SCANNING ANALYST REPORTS...
      </p>
      <p style={{ color:"#44403c", fontSize:11, fontFamily:"'DM Mono', monospace" }}>
        Powered by Google Gemini + Live Search
      </p>
    </div>
  );
}

function InfoBlock({ icon, label, content, borderColor="#d97706" }) {
  return (
    <div style={{
      background:"rgba(255,255,255,0.025)",
      border:`1px solid rgba(255,255,255,0.07)`,
      borderLeft:`3px solid ${borderColor}`,
      borderRadius:10, padding:"18px 20px",
      animation:"fadeUp 0.35s ease forwards",
    }}>
      <div style={{ fontSize:11, color:borderColor, letterSpacing:2, textTransform:"uppercase", marginBottom:10, fontFamily:"'DM Mono', monospace" }}>
        {icon} {label}
      </div>
      <p style={{ margin:0, fontSize:15, color:"#e7e5e4", lineHeight:1.8, fontFamily:"'Lora', Georgia, serif" }}>
        {content}
      </p>
    </div>
  );
}

function AddStockModal({ onClose, onAdd }) {
  const [sym, setSym]           = useState("");
  const [name, setName]         = useState("");
  const [shares, setShares]     = useState("");
  const [avg, setAvg]           = useState("");
  const [currency, setCurrency] = useState("EUR");
  const [type, setType]         = useState("stock");
  const [emoji, setEmoji]       = useState("📈");

  const inputStyle = {
    background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.12)",
    borderRadius:8, padding:"10px 14px", color:"#e7e5e4", fontSize:14,
    fontFamily:"'DM Mono', monospace", width:"100%", boxSizing:"border-box", outline:"none"
  };
  const labelStyle = { fontSize:11, color:"#a8a29e", letterSpacing:1.5, textTransform:"uppercase", marginBottom:6, display:"block", fontFamily:"'DM Mono', monospace" };

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.75)", zIndex:100, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(6px)" }}>
      <div style={{ background:"#1c1917", border:"1px solid rgba(245,158,11,0.3)", borderRadius:16, padding:32, width:420, maxWidth:"90vw", boxShadow:"0 24px 80px rgba(0,0,0,0.6)" }}>
        <div style={{ fontSize:18, fontWeight:700, color:"#fef3c7", marginBottom:6, fontFamily:"'Lora', Georgia, serif" }}>Add a Stock or ETF</div>
        <p style={{ color:"#78716c", fontSize:13, marginBottom:24, fontFamily:"'DM Mono', monospace" }}>Track any stock you're interested in</p>

        <div style={{ display:"grid", gap:16 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <div>
              <label style={labelStyle}>Ticker Symbol</label>
              <input style={inputStyle} placeholder="e.g. ASML" value={sym} onChange={e => setSym(e.target.value.toUpperCase())} />
            </div>
            <div>
              <label style={labelStyle}>Emoji Icon</label>
              <input style={inputStyle} placeholder="🔬" value={emoji} onChange={e => setEmoji(e.target.value)} />
            </div>
          </div>
          <div>
            <label style={labelStyle}>Company / Fund Name</label>
            <input style={inputStyle} placeholder="e.g. ASML Holding NV" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
            <div>
              <label style={labelStyle}>Shares</label>
              <input style={inputStyle} type="number" placeholder="5" value={shares} onChange={e => setShares(e.target.value)} />
            </div>
            <div>
              <label style={labelStyle}>Avg Cost</label>
              <input style={inputStyle} type="number" placeholder="700" value={avg} onChange={e => setAvg(e.target.value)} />
            </div>
            <div>
              <label style={labelStyle}>Currency</label>
              <select style={{ ...inputStyle, cursor:"pointer" }} value={currency} onChange={e => setCurrency(e.target.value)}>
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
                <option value="GBP">GBP</option>
              </select>
            </div>
          </div>
          <div>
            <label style={labelStyle}>Type</label>
            <div style={{ display:"flex", gap:10 }}>
              {["stock","etf"].map(t => (
                <button key={t} onClick={() => setType(t)} style={{
                  flex:1, padding:"9px 0", borderRadius:8, cursor:"pointer", fontSize:13,
                  fontFamily:"'DM Mono', monospace", textTransform:"uppercase", letterSpacing:1,
                  background: type===t ? "rgba(245,158,11,0.2)" : "rgba(255,255,255,0.04)",
                  border: type===t ? "1px solid rgba(245,158,11,0.5)" : "1px solid rgba(255,255,255,0.1)",
                  color: type===t ? "#fbbf24" : "#78716c"
                }}>{t}</button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display:"flex", gap:10, marginTop:24 }}>
          <button onClick={onClose} style={{ flex:1, padding:"11px 0", borderRadius:8, cursor:"pointer", background:"transparent", border:"1px solid rgba(255,255,255,0.1)", color:"#78716c", fontSize:13, fontFamily:"'DM Mono', monospace" }}>Cancel</button>
          <button onClick={() => { if(!sym||!name) return; onAdd({ symbol:sym, name, shares:parseFloat(shares)||0, avgCost:parseFloat(avg)||0, currency, type, emoji }); onClose(); }} style={{ flex:2, padding:"11px 0", borderRadius:8, cursor:"pointer", background:"linear-gradient(135deg, #f59e0b, #d97706)", border:"none", color:"#1c1917", fontWeight:700, fontSize:13, fontFamily:"'DM Mono', monospace", letterSpacing:1 }}>
            ADD TO TRACKER
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [portfolio, setPortfolio] = useState(PORTFOLIO);
  const [selected, setSelected]   = useState(PORTFOLIO[0]);
  const [cache, setCache]         = useState({});
  const [loading, setLoading]     = useState(false);
  const [tab, setTab]             = useState("overview");
  const [showAdd, setShowAdd]     = useState(false);
  const [error, setError]         = useState(null);

  const fetchAnalysis = useCallback(async (stock) => {
    if (cache[stock.symbol]) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stockName: stock.name, symbol: stock.symbol })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setCache(prev => ({ ...prev, [stock.symbol]: data }));
    } catch (e) {
      setError(e.message || "Could not load analysis. Please try again.");
    }
    setLoading(false);
  }, [cache]);

  useEffect(() => { fetchAnalysis(selected); }, [selected]);

  const info   = cache[selected.symbol];
  const colors = info?.verdict ? vc(info.verdict) : vc("NEUTRAL");
  const stocks = portfolio.filter(s => s.type === "stock");
  const etfs   = portfolio.filter(s => s.type === "etf");

  const SidebarItem = ({ stock }) => {
    const c = cache[stock.symbol];
    const isActive = selected.symbol === stock.symbol;
    return (
      <button onClick={() => { setSelected(stock); setTab("overview"); }} style={{
        width:"100%",
        background: isActive ? "rgba(245,158,11,0.1)" : "transparent",
        border: isActive ? "1px solid rgba(245,158,11,0.3)" : "1px solid transparent",
        borderRadius:9, padding:"11px 13px", cursor:"pointer",
        display:"flex", alignItems:"center", gap:10, marginBottom:4,
        transition:"all 0.18s", textAlign:"left",
      }}>
        <span style={{ fontSize:18, flexShrink:0 }}>{stock.emoji}</span>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ fontSize:13, fontWeight:700, color: isActive ? "#fbbf24" : "#d6d3d1", fontFamily:"'DM Mono', monospace", letterSpacing:0.5 }}>
            {stock.symbol}
          </div>
          <div style={{ fontSize:10, color:"#57534e", marginTop:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
            {stock.shares} {stock.type==="etf" ? "units" : "shares"}
          </div>
        </div>
        {c && <Dot color={vc(c.verdict).text} />}
      </button>
    );
  };

  return (
    <div style={{ minHeight:"100vh", background:"#0c0a09", color:"#e7e5e4", display:"flex", flexDirection:"column" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:wght@400;600;700&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
        @keyframes bounce { 0%,80%,100%{transform:scale(0.6);opacity:0.4} 40%{transform:scale(1);opacity:1} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        input::placeholder { color:#44403c; }
        input:focus, select:focus { border-color:rgba(245,158,11,0.5) !important; }
        ::-webkit-scrollbar { width:3px; }
        ::-webkit-scrollbar-thumb { background:#292524; border-radius:2px; }
      `}</style>

      {showAdd && <AddStockModal onClose={() => setShowAdd(false)} onAdd={s => setPortfolio(prev => [...prev, s])} />}

      {/* Top bar */}
      <div style={{ borderBottom:"1px solid rgba(255,255,255,0.06)", padding:"16px 28px", display:"flex", alignItems:"center", justifyContent:"space-between", background:"rgba(255,255,255,0.015)", flexShrink:0 }}>
        <div>
          <div style={{ fontSize:10, letterSpacing:4, color:"#78716c", textTransform:"uppercase", fontFamily:"'DM Mono', monospace", marginBottom:3 }}>
            Personal Portfolio Intelligence
          </div>
          <div style={{ fontSize:22, fontWeight:700, color:"#fef3c7", fontFamily:"'Lora', Georgia, serif" }}>
            My Stock Tracker
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ background:"rgba(66,133,244,0.1)", border:"1px solid rgba(66,133,244,0.25)", borderRadius:20, padding:"6px 14px", fontSize:11, color:"#60a5fa", fontFamily:"'DM Mono', monospace", letterSpacing:0.5 }}>
            ✦ POWERED BY GOOGLE GEMINI — FREE
          </div>
          <button onClick={() => setShowAdd(true)} style={{ background:"linear-gradient(135deg, #f59e0b, #d97706)", border:"none", borderRadius:8, padding:"8px 16px", color:"#1c1917", fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"'DM Mono', monospace", letterSpacing:1 }}>
            + ADD STOCK
          </button>
        </div>
      </div>

      <div style={{ display:"flex", flex:1, overflow:"hidden" }}>
        {/* Sidebar */}
        <div style={{ width:220, flexShrink:0, borderRight:"1px solid rgba(255,255,255,0.05)", padding:"20px 12px", overflowY:"auto", background:"rgba(0,0,0,0.25)" }}>
          <div style={{ fontSize:9, letterSpacing:3, color:"#44403c", textTransform:"uppercase", marginBottom:12, paddingLeft:6, fontFamily:"'DM Mono', monospace" }}>Stocks</div>
          {stocks.map(s => <SidebarItem key={s.symbol} stock={s} />)}
          <div style={{ fontSize:9, letterSpacing:3, color:"#44403c", textTransform:"uppercase", margin:"20px 0 12px", paddingLeft:6, fontFamily:"'DM Mono', monospace" }}>ETF's</div>
          {etfs.map(s => <SidebarItem key={s.symbol} stock={s} />)}
        </div>

        {/* Main */}
        <div style={{ flex:1, overflowY:"auto", padding:"28px 32px" }}>
          {/* Header */}
          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:24, flexWrap:"wrap", gap:12 }}>
            <div style={{ display:"flex", gap:14, alignItems:"center" }}>
              <span style={{ fontSize:36 }}>{selected.emoji}</span>
              <div>
                <h1 style={{ fontSize:24, fontWeight:700, color:"#fef3c7", fontFamily:"'Lora', Georgia, serif", lineHeight:1.2 }}>{selected.name}</h1>
                <div style={{ fontSize:12, color:"#57534e", marginTop:4, fontFamily:"'DM Mono', monospace", letterSpacing:0.5 }}>
                  {selected.symbol} &nbsp;·&nbsp; {selected.shares} {selected.type==="etf" ? "units" : "shares"} &nbsp;·&nbsp; avg {selected.currency} {selected.avgCost}
                </div>
              </div>
            </div>
            {info?.verdict && (
              <div style={{ background:colors.bg, border:`1px solid ${colors.border}`, borderRadius:20, padding:"8px 22px", color:colors.text, fontWeight:700, fontSize:12, letterSpacing:3, fontFamily:"'DM Mono', monospace" }}>
                {info.verdict}
              </div>
            )}
          </div>

          {/* Tabs */}
          <div style={{ display:"flex", marginBottom:24, borderBottom:"1px solid rgba(255,255,255,0.06)" }}>
            {["overview","analysts","risks"].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                background:"transparent", border:"none", cursor:"pointer",
                padding:"10px 22px", fontSize:12, fontFamily:"'DM Mono', monospace",
                letterSpacing:1.5, textTransform:"uppercase",
                color: tab===t ? "#f59e0b" : "#57534e",
                borderBottom: tab===t ? "2px solid #f59e0b" : "2px solid transparent",
                marginBottom:-1, transition:"all 0.15s"
              }}>{t}</button>
            ))}
          </div>

          {loading && !info && <Spinner />}

          {error && (
            <div style={{ background:"rgba(248,113,113,0.08)", border:"1px solid rgba(248,113,113,0.2)", borderRadius:10, padding:18, color:"#f87171", fontSize:14, fontFamily:"'DM Mono', monospace" }}>
              ⚠️ {error}
            </div>
          )}

          {info && !loading && (
            <div style={{ display:"grid", gap:14, animation:"fadeUp 0.3s ease forwards" }}>
              {tab === "overview" && <>
                <InfoBlock icon="📰" label="What's Happening Now"  content={info.summary}       borderColor="#f59e0b" />
                <InfoBlock icon="🚀" label="Big News / Key Project" content={info.bigNews}       borderColor="#60a5fa" />
                <InfoBlock icon="🏁" label="Analyst Verdict"        content={info.verdictReason} borderColor={colors.text} />
              </>}
              {tab === "analysts" && <>
                <InfoBlock icon="🔍" label="What Analysts Are Saying" content={info.analystView}        borderColor="#f59e0b" />
                <InfoBlock icon="👥" label="Investor Sentiment"        content={info.investorSentiment}  borderColor="#34d399" />
              </>}
              {tab === "risks" && <>
                <InfoBlock icon="⚠️" label="Watch Out For" content={info.watchOut} borderColor="#f87171" />
                <div style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:10, padding:"16px 18px" }}>
                  <p style={{ color:"#44403c", fontSize:12, lineHeight:1.8, fontFamily:"'DM Mono', monospace" }}>
                    ℹ️ This tracker shows publicly available analyst opinions and news — it is not financial advice. Always do your own research or consult a professional before making investment decisions.
                  </p>
                </div>
              </>}

              <button onClick={() => {
                setCache(prev => { const n={...prev}; delete n[selected.symbol]; return n; });
                setTimeout(() => fetchAnalysis(selected), 50);
              }} style={{ alignSelf:"flex-start", background:"transparent", border:"1px solid rgba(255,255,255,0.1)", borderRadius:7, padding:"8px 16px", color:"#57534e", cursor:"pointer", fontSize:11, fontFamily:"'DM Mono', monospace", letterSpacing:1, marginTop:4 }}>
                🔄 REFRESH ANALYSIS
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
