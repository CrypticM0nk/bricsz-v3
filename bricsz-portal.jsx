import { useState, useEffect, useRef } from "react";

const COLORS = {
  surface: "#121414",
  surfaceLow: "#1a1c1c",
  surfaceContainer: "#1e2020",
  surfaceHigh: "#282a2b",
  surfaceHighest: "#333535",
  surfaceLowest: "#0c0f0f",
  surfaceBright: "#37393a",
  onSurface: "#e2e2e2",
  onSurfaceVariant: "#dbc2b0",
  outlineVariant: "#554336",
  outline: "#a38c7c",
  amber: "#D97706",
  amberLight: "#ffb77d",
  slate800: "#1E293B",
  slate900: "#0F172A",
};

const tickerData = [
  { label: "USD/CNY", value: "7.2410", change: "+0.12%", up: true },
  { label: "BRENT CRUDE", value: "$82.45", change: "-0.45%", up: false },
  { label: "GOLD", value: "$2,341.20", change: "+0.88%", up: true },
  { label: "SHANGHAI COMPOSITE", value: "3,124.50", change: "+0.80%", up: true },
  { label: "NIFTY 50", value: "22,096.75", change: "+1.20%", up: true },
  { label: "MOEX RUSSIA", value: "3,248.12", change: "-0.12%", up: false },
  { label: "BOVESPA", value: "127,492.00", change: "+0.32%", up: true },
  { label: "RUB/USD", value: "91.24", change: "0.00%", up: null },
  { label: "JSE TOP 40", value: "68,412.30", change: "+0.88%", up: true },
  { label: "WHEAT", value: "$562.50", change: "+1.22%", up: true },
];

function Ticker() {
  const items = [...tickerData, ...tickerData, ...tickerData];
  return (
    <div style={{
      background: COLORS.surfaceLowest,
      borderBottom: `1px solid ${COLORS.outlineVariant}`,
      overflow: "hidden",
      height: "32px",
      display: "flex",
      alignItems: "center",
      position: "relative",
      flexShrink: 0,
    }}>
      <div style={{
        display: "flex",
        gap: "48px",
        animation: "ticker 60s linear infinite",
        whiteSpace: "nowrap",
        paddingLeft: "100%",
      }}>
        {items.map((item, i) => (
          <span key={i} style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px",
            letterSpacing: "0.08em",
            display: "inline-flex",
            gap: "8px",
            alignItems: "center",
          }}>
            <span style={{ color: COLORS.amber }}>{item.label}</span>
            <span style={{ color: COLORS.onSurfaceVariant }}>{item.value}</span>
            <span style={{ color: item.up === true ? "#4ade80" : item.up === false ? "#f87171" : COLORS.onSurfaceVariant }}>
              {item.up === true ? "▲" : item.up === false ? "▼" : "–"} {item.change}
            </span>
          </span>
        ))}
      </div>
      <style>{`@keyframes ticker { 0% { transform: translateX(0); } 100% { transform: translateX(-33.33%); } }`}</style>
    </div>
  );
}

function Nav({ screen, setScreen, menuOpen, setMenuOpen }) {
  const navItems = ["BRICS", "Global Economy", "Nuclear Energy", "Geopolitics", "Trade", "Markets"];
  const screenMap = { "BRICS": "home", "Nuclear Energy": "article" };

  return (
    <header style={{
      background: "rgba(18,20,20,0.95)",
      backdropFilter: "blur(12px)",
      borderBottom: `1px solid ${COLORS.outlineVariant}`,
      position: "sticky",
      top: 0,
      zIndex: 50,
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 clamp(20px, 5vw, 80px)",
        height: "64px",
        maxWidth: "1280px",
        margin: "0 auto",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <button onClick={() => setMenuOpen(!menuOpen)} style={{
            background: "none", border: "none", color: COLORS.onSurface,
            cursor: "pointer", fontSize: "22px", padding: "4px", lineHeight: 1,
          }}>☰</button>
          <button onClick={() => setScreen("home")} style={{
            background: "none", border: "none", cursor: "pointer", padding: 0,
          }}>
            <span style={{
              fontFamily: "'Libre Caslon Text', serif",
              fontSize: "clamp(28px, 4vw, 48px)",
              color: COLORS.onSurface,
              letterSpacing: "-0.04em",
              textTransform: "uppercase",
              fontWeight: 400,
              lineHeight: 1,
            }}>BRICSZ</span>
          </button>
        </div>

        <nav style={{ display: "flex", gap: "28px", alignItems: "center" }} className="desktop-nav">
          {navItems.map(item => (
            <button key={item} onClick={() => screenMap[item] && setScreen(screenMap[item])} style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "'Hanken Grotesk', sans-serif",
              fontSize: "13px",
              letterSpacing: "0.06em",
              fontWeight: 600,
              color: (screen === "home" && item === "BRICS") || (screen === "article" && item === "Nuclear Energy")
                ? COLORS.amber : COLORS.onSurfaceVariant,
              borderBottom: (screen === "home" && item === "BRICS") || (screen === "article" && item === "Nuclear Energy")
                ? `2px solid ${COLORS.amber}` : "2px solid transparent",
              paddingBottom: "2px",
              transition: "color 0.2s",
              textTransform: "uppercase",
            }}>{item}</button>
          ))}
        </nav>

        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <button style={{
            background: "none", border: "none", color: COLORS.onSurfaceVariant,
            cursor: "pointer", fontSize: "20px",
          }}>⌕</button>
          <button style={{
            background: COLORS.amber,
            border: "none",
            color: "#1a0a00",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "10px",
            letterSpacing: "0.18em",
            fontWeight: 700,
            padding: "8px 18px",
            cursor: "pointer",
            textTransform: "uppercase",
          }}>Subscribe</button>
        </div>
      </div>

      {menuOpen && (
        <div style={{
          position: "fixed", inset: 0, background: COLORS.surface, zIndex: 200,
          padding: "24px clamp(20px, 5vw, 48px)",
          display: "flex", flexDirection: "column",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "48px" }}>
            <span style={{
              fontFamily: "'Libre Caslon Text', serif",
              fontSize: "clamp(28px, 6vw, 48px)",
              color: COLORS.onSurface, letterSpacing: "-0.04em",
              textTransform: "uppercase", fontWeight: 400,
            }}>BRICSZ</span>
            <button onClick={() => setMenuOpen(false)} style={{
              background: "none", border: "none", color: COLORS.onSurface,
              cursor: "pointer", fontSize: "24px",
            }}>✕</button>
          </div>
          <nav style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {navItems.map((item, i) => (
              <button key={item} onClick={() => { screenMap[item] && setScreen(screenMap[item]); setMenuOpen(false); }} style={{
                background: "none", border: "none", borderBottom: `1px solid ${COLORS.outlineVariant}`,
                textAlign: "left", padding: "20px 0",
                fontFamily: "'Libre Caslon Text', serif",
                fontSize: "clamp(24px, 5vw, 36px)",
                color: i === 0 ? COLORS.amber : COLORS.onSurface,
                cursor: "pointer", fontWeight: 400,
              }}>{item}</button>
            ))}
          </nav>
          <div style={{ marginTop: "auto", paddingTop: "32px" }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: COLORS.onSurfaceVariant, letterSpacing: "0.1em" }}>
              PRECISE GEOPOLITICAL INTELLIGENCE FOR THE MULTIPOLAR CENTURY
            </p>
          </div>
        </div>
      )}
    </header>
  );
}

function HomeScreen({ setScreen }) {
  return (
    <main>
      {/* Hero */}
      <section style={{ position: "relative", height: "78vh", minHeight: "500px", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuA577PU6A8QYnYNRTm_CPqHLf-7PPpXwwPbCp38WMVbuC-oaCe9zEgskLN4si2uCqiv06qEeUtXpOMXV7DTjlQT1bkqzpTGQDGtxO2zgTez8JqlXd9jYY5HIb0YTEWHjZqQcLCov6PHbekFW91Pv6w0YQqPoY-XQal1XxCWysdCV0YpZf7IKueVWrfBnEbPdUPj1uIZb-e4D4DcAhgQ98XT1VYSiHszm3a5NXCdyQM56gq-5mJJjImylBkuF70ydPCxLPSi1-UTBlc')`,
          backgroundSize: "cover", backgroundPosition: "center",
          filter: "brightness(0.6)",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(12,15,15,1) 0%, rgba(12,15,15,0.5) 40%, rgba(12,15,15,0) 100%)",
        }} />
        <div style={{ position: "relative", zIndex: 10, padding: "0 clamp(20px, 5vw, 80px) 64px", maxWidth: "1280px", width: "100%", margin: "0 auto" }}>
          <div style={{ marginBottom: "16px" }}>
            <span style={{
              background: COLORS.amber, color: "#1a0a00",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px", letterSpacing: "0.18em",
              padding: "4px 10px", textTransform: "uppercase", fontWeight: 700,
            }}>Cover Story / Global Trade</span>
          </div>
          <h1 style={{
            fontFamily: "'Libre Caslon Text', serif",
            fontSize: "clamp(32px, 5vw, 60px)",
            color: "#fff",
            fontWeight: 400,
            lineHeight: 1.1,
            maxWidth: "860px",
            marginBottom: "20px",
            letterSpacing: "-0.02em",
          }}>
            The New Silk Road: How BRICS Infrastructure is Redrawing the Global Trade Map
          </h1>
          <p style={{
            fontFamily: "'Hanken Grotesk', sans-serif",
            fontSize: "clamp(16px, 2vw, 19px)",
            color: COLORS.onSurfaceVariant,
            maxWidth: "640px",
            lineHeight: 1.6,
            marginBottom: "28px",
          }}>
            A deep dive into the multi-trillion dollar logistical corridors spanning Eurasia and Africa, challenging established maritime routes and shifting the center of economic gravity eastward.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: COLORS.onSurfaceVariant, letterSpacing: "0.08em", textTransform: "uppercase" }}>By Dr. Mikhail Volkov</span>
            <span style={{ width: "4px", height: "4px", background: COLORS.amber, borderRadius: "50%" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: COLORS.onSurfaceVariant, letterSpacing: "0.08em", textTransform: "uppercase" }}>12 Min Read</span>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 clamp(20px, 5vw, 80px)" }}>

        {/* Energy Frontiers */}
        <section style={{ marginTop: "80px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderBottom: `1px solid ${COLORS.outlineVariant}`, paddingBottom: "16px", marginBottom: "48px" }}>
            <h2 style={{ fontFamily: "'Libre Caslon Text', serif", fontSize: "28px", color: COLORS.onSurface, textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 400 }}>Energy Frontiers</h2>
            <a href="#" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: COLORS.amber, textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase" }}>View All Intelligence</a>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr clamp(220px, 30%, 360px)", gap: "48px" }} className="energy-grid">
            {/* Feature */}
            <div style={{ cursor: "pointer" }} onClick={() => setScreen("article")}>
              <div style={{ overflow: "hidden", marginBottom: "24px", border: `1px solid ${COLORS.outlineVariant}`, position: "relative" }}>
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBp_2jwOREHkodHRT2jkYECxvRVxq0fxWLg7ZjA_I6wOO0L__1ITDwzJUsWT65DduovLrhmhBcW00addE6y-jNagrdli9xasO6ujY13S2FuuoHiLlWh56pwjPOO5zOPoXYURMVAyV_0vcmql_9OFQVTocB_fItHZIAnkcRKRC14efrYy_-lbdLrdcJKXKzlipUsR0e9jb99rM8maPYKUNVBT_vq4zGm9xLWht2vwbGblyJq4dA7twvOB-FZNZWdtglz2S5mWyEe90k"
                  alt="Nuclear facility"
                  style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", display: "block", transition: "transform 0.6s", filter: "grayscale(15%)" }}
                />
                <div style={{ position: "absolute", top: "16px", left: "16px", background: "rgba(18,20,20,0.8)", backdropFilter: "blur(4px)", border: `1px solid ${COLORS.outlineVariant}`, padding: "4px 10px" }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#fff", letterSpacing: "0.1em", textTransform: "uppercase" }}>Special Report</span>
                </div>
              </div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: COLORS.amber, textTransform: "uppercase", letterSpacing: "0.12em", display: "block", marginBottom: "8px" }}>Intelligence Report</span>
              <h3 style={{ fontFamily: "'Libre Caslon Text', serif", fontSize: "clamp(22px, 2.5vw, 30px)", color: COLORS.onSurface, fontWeight: 400, lineHeight: 1.2, marginBottom: "12px" }}>
                Atomic Sovereignty: Why Developing Nations are Racing for SMR Technology
              </h3>
              <p style={{ fontFamily: "'Hanken Grotesk', sans-serif", fontSize: "16px", color: COLORS.onSurfaceVariant, lineHeight: 1.6 }}>
                From Riyadh to Brasilia, the shift toward Small Modular Reactors represents a fundamental realignment of global energy security architecture.
              </p>
            </div>

            {/* Sidebar articles */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {[
                { cat: "Technology", title: "Nuclear Fusion: The South African Venture Into Sustainable Base-Load", sub: "New investment consortiums target the Cape region for first-generation pilot plants." },
                { cat: "Sustainability", title: "The Green Corridor: Hydrogen Fuel Infrastructure in India", sub: "Reliance and Adani pivot towards massive electrolysis arrays to decarbonize heavy industry." },
                { cat: "Extraction", title: "Brazilian Pre-Salt: Deep Sea Drilling in the Multipolar Era", sub: "Petrobras expands exploration rights as global demand for sweet crude spikes." },
              ].map((a, i) => (
                <article key={i} style={{ borderBottom: i < 2 ? `1px solid ${COLORS.outlineVariant}` : "none", paddingBottom: i < 2 ? "24px" : 0, marginBottom: i < 2 ? "24px" : 0, cursor: "pointer" }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: COLORS.amber, textTransform: "uppercase", letterSpacing: "0.12em", display: "block", marginBottom: "8px" }}>{a.cat}</span>
                  <h4 style={{ fontFamily: "'Libre Caslon Text', serif", fontSize: "20px", color: COLORS.onSurface, fontWeight: 400, lineHeight: 1.25, marginBottom: "8px" }}>{a.title}</h4>
                  <p style={{ fontFamily: "'Hanken Grotesk', sans-serif", fontSize: "14px", color: COLORS.onSurfaceVariant, lineHeight: 1.5 }}>{a.sub}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Analyst's Desk + Sidebar */}
        <section style={{ marginTop: "80px", display: "grid", gridTemplateColumns: "1fr clamp(220px, 30%, 360px)", gap: "48px", alignItems: "start" }} className="analyst-grid">
          <div>
            <div style={{ marginBottom: "40px" }}>
              <h2 style={{ fontFamily: "'Libre Caslon Text', serif", fontSize: "28px", color: COLORS.onSurface, textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 400, marginBottom: "4px" }}>The Analyst's Desk</h2>
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: COLORS.onSurfaceVariant, letterSpacing: "0.1em", textTransform: "uppercase" }}>Deep Dive Geopolitical Insights</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }} className="cards-grid">
              {[
                { icon: "⚖", tag: "Confidential", title: "Currency Wars: The BRICS Pay Architecture", body: "An examination of the technical hurdles and strategic advantages of a cross-border digital payment system designed to bypass SWIFT.", author: "AS", name: "Amara Singh", role: "Senior Macro Analyst" },
                { icon: "◈", tag: "Dispatch", title: "Semiconductor Sovereignty in East Asia", body: "Mapping the shift in silicon supply chains as China accelerates self-sufficiency in 7nm and 5nm production nodes.", author: "JL", name: "James Lowery", role: "Tech & Intelligence Lead" },
                { icon: "◎", tag: "Exclusive", title: "The Arctic Route: Russia's Northern Sea Corridor", body: "Icebreakers and strategic ports: How thinning polar ice is creating a year-round alternative to Suez.", author: "EM", name: "Elena Morozova", role: "Geopolitics Specialist" },
                { icon: "▦", tag: "Market Watch", title: "Commodity Supercycles & The New Reserve", body: "Why real assets are becoming the primary hedge for central banks in the Global South.", author: "DH", name: "David He", role: "Equity Research" },
              ].map((c, i) => (
                <div key={i} style={{
                  background: COLORS.surfaceLow, border: `1px solid ${COLORS.outlineVariant}`,
                  padding: "24px", cursor: "pointer", display: "flex", flexDirection: "column",
                  transition: "border-color 0.3s",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
                    <span style={{ fontSize: "20px", color: COLORS.amber }}>{c.icon}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: COLORS.onSurfaceVariant, border: `1px solid ${COLORS.outlineVariant}`, padding: "3px 8px", textTransform: "uppercase", letterSpacing: "0.1em" }}>{c.tag}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Libre Caslon Text', serif", fontSize: "20px", color: COLORS.onSurface, fontWeight: 400, lineHeight: 1.3, marginBottom: "12px", flex: 1 }}>{c.title}</h3>
                  <p style={{ fontFamily: "'Hanken Grotesk', sans-serif", fontSize: "13px", color: COLORS.onSurfaceVariant, lineHeight: 1.6, marginBottom: "20px" }}>{c.body}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{ width: "36px", height: "36px", background: COLORS.slate800, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: COLORS.amber, flexShrink: 0 }}>{c.author}</div>
                    <div>
                      <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: COLORS.onSurface, margin: 0 }}>{c.name}</p>
                      <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: COLORS.onSurfaceVariant, margin: 0 }}>{c.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside style={{ position: "sticky", top: "80px" }}>
            {/* Markets */}
            <div style={{ marginBottom: "40px" }}>
              <h3 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: COLORS.amber, textTransform: "uppercase", letterSpacing: "0.18em", borderBottom: `1px solid ${COLORS.outlineVariant}`, paddingBottom: "12px", marginBottom: "20px" }}>Market Intelligence</h3>
              {[
                { name: "Shanghai Composite", val: "+1.24%", up: true },
                { name: "MOEX Russia", val: "-0.42%", up: false },
                { name: "Bovespa Brazil", val: "+0.15%", up: true },
                { name: "Nifty 50 India", val: "+0.89%", up: true },
                { name: "JSE Top 40", val: "--", up: null },
              ].map((m, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid rgba(85,67,54,0.3)` }}>
                  <span style={{ fontFamily: "'Hanken Grotesk', sans-serif", fontSize: "14px", fontWeight: 600, color: COLORS.onSurface }}>{m.name}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: m.up === true ? "#4ade80" : m.up === false ? "#f87171" : COLORS.onSurfaceVariant }}>{m.val}</span>
                </div>
              ))}
            </div>

            {/* Trending */}
            <div style={{ marginBottom: "40px" }}>
              <h3 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: COLORS.amber, textTransform: "uppercase", letterSpacing: "0.18em", borderBottom: `1px solid ${COLORS.outlineVariant}`, paddingBottom: "12px", marginBottom: "20px" }}>Trending Analysis</h3>
              {[
                "How the BRICS+ expansion reshapes OPEC+ oil dynamics.",
                "The role of Critical Minerals in the next decade of diplomacy.",
                "Digital Yuan adoption rates in cross-border trade: A 2024 update.",
              ].map((t, i) => (
                <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start", marginBottom: "24px", cursor: "pointer" }}>
                  <span style={{ fontFamily: "'Libre Caslon Text', serif", fontSize: "28px", color: COLORS.outlineVariant, lineHeight: 1, flexShrink: 0, fontWeight: 400 }}>0{i + 1}</span>
                  <p style={{ fontFamily: "'Libre Caslon Text', serif", fontSize: "17px", color: COLORS.onSurface, lineHeight: 1.35, fontWeight: 400 }}>{t}</p>
                </div>
              ))}
            </div>

            {/* Newsletter */}
            <div style={{ background: COLORS.surfaceHigh, padding: "28px", border: `1px solid rgba(217,119,6,0.3)` }}>
              <h4 style={{ fontFamily: "'Libre Caslon Text', serif", fontSize: "22px", color: COLORS.onSurface, fontWeight: 400, marginBottom: "10px" }}>The Morning Dispatch</h4>
              <p style={{ fontFamily: "'Hanken Grotesk', sans-serif", fontSize: "13px", color: COLORS.onSurfaceVariant, lineHeight: 1.6, marginBottom: "20px" }}>Daily intelligence briefings on the shifting global order. Delivered at 06:00 UTC.</p>
              <input type="email" placeholder="Institutional Email" style={{
                width: "100%", background: "transparent",
                border: "none", borderBottom: `1px solid ${COLORS.outline}`,
                color: COLORS.onSurface, fontFamily: "'JetBrains Mono', monospace",
                fontSize: "12px", padding: "10px 0", outline: "none",
                marginBottom: "16px", boxSizing: "border-box",
              }} />
              <button style={{
                width: "100%", background: COLORS.amber, border: "none",
                color: "#1a0a00", fontFamily: "'JetBrains Mono', monospace",
                fontSize: "11px", letterSpacing: "0.18em", fontWeight: 700,
                padding: "14px", cursor: "pointer", textTransform: "uppercase",
              }}>Request Briefing</button>
            </div>
          </aside>
        </section>
      </div>

      {/* Footer */}
      <footer style={{ background: COLORS.surfaceLowest, borderTop: `1px solid ${COLORS.outlineVariant}`, marginTop: "100px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "64px clamp(20px, 5vw, 80px)", display: "flex", flexWrap: "wrap", gap: "48px", justifyContent: "space-between" }}>
          <div style={{ maxWidth: "300px" }}>
            <div style={{ fontFamily: "'Libre Caslon Text', serif", fontSize: "clamp(28px, 4vw, 40px)", color: COLORS.onSurface, letterSpacing: "-0.04em", textTransform: "uppercase", fontWeight: 400, marginBottom: "16px" }}>BRICSZ</div>
            <p style={{ fontFamily: "'Hanken Grotesk', sans-serif", fontSize: "14px", color: COLORS.onSurfaceVariant, lineHeight: 1.7, marginBottom: "24px" }}>
              Defining the narrative of the multi-polar world through rigorous analysis and real-time intelligence for the global decision-maker.
            </p>
            <div style={{ display: "flex", gap: "12px" }}>
              {["𝕏", "in", "yt"].map(s => (
                <button key={s} style={{ width: "36px", height: "36px", border: `1px solid ${COLORS.outlineVariant}`, background: "none", color: COLORS.onSurfaceVariant, cursor: "pointer", fontSize: "14px", fontWeight: 600 }}>{s}</button>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", gap: "48px", flexWrap: "wrap" }}>
            {[
              { head: "Network", links: ["Intelligence Network", "Regional Hubs", "Events & Summits", "Data Terminal"] },
              { head: "Company", links: ["About Us", "Editorial Guidelines", "Privacy Policy", "Contact"] },
            ].map(col => (
              <div key={col.head}>
                <h5 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: COLORS.amber, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "20px" }}>{col.head}</h5>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "14px" }}>
                  {col.links.map(l => (
                    <li key={l}><a href="#" style={{ fontFamily: "'Hanken Grotesk', sans-serif", fontSize: "13px", fontWeight: 600, color: COLORS.onSurfaceVariant, textDecoration: "none" }}>{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "20px clamp(20px, 5vw, 80px)", borderTop: `1px solid rgba(85,67,54,0.3)` }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "rgba(219,194,176,0.5)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            © 2024 BRICSZ Media Group. All rights reserved. Precise Geopolitical Intelligence.
          </p>
        </div>
      </footer>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .energy-grid { grid-template-columns: 1fr !important; }
          .analyst-grid { grid-template-columns: 1fr !important; }
          .cards-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}

function ArticleScreen({ setScreen }) {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const container = document.getElementById("app-container");
    const handle = () => {
      const el = container || document.documentElement;
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setScrollPct(Math.min(100, pct));
    };
    const el = container || window;
    el.addEventListener("scroll", handle);
    return () => el.removeEventListener("scroll", handle);
  }, []);

  return (
    <main>
      {/* Progress bar */}
      <div style={{ height: "3px", background: COLORS.outlineVariant, position: "sticky", top: 0, zIndex: 49 }}>
        <div style={{ height: "100%", background: COLORS.amber, width: `${scrollPct}%`, transition: "width 0.1s" }} />
      </div>

      {/* Hero */}
      <section style={{ position: "relative", height: "82vh", minHeight: "480px", overflow: "hidden" }}>
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBp_2jwOREHkodHRT2jkYECxvRVxq0fxWLg7ZjA_I6wOO0L__1ITDwzJUsWT65DduovLrhmhBcW00addE6y-jNagrdli9xasO6ujY13S2FuuoHiLlWh56pwjPOO5zOPoXYURMVAyV_0vcmql_9OFQVTocB_fItHZIAnkcRKRC14efrYy_-lbdLrdcJKXKzlipUsR0e9jb99rM8maPYKUNVBT_vq4zGm9xLWht2vwbGblyJq4dA7twvOB-FZNZWdtglz2S5mWyEe90k"
          alt="Nuclear facility"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(18,20,20,1) 0%, rgba(18,20,20,0.45) 50%, rgba(18,20,20,0.1) 100%)" }} />
        <div style={{
          position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end",
          padding: "0 clamp(20px, 5vw, 80px) 60px",
          maxWidth: "1280px", margin: "0 auto", left: 0, right: 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <span style={{ background: "rgba(217,119,6,0.2)", color: COLORS.amber, fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", padding: "4px 12px", textTransform: "uppercase", letterSpacing: "0.16em", border: `1px solid rgba(217,119,6,0.3)` }}>Energy & Resources</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: COLORS.onSurfaceVariant, textTransform: "uppercase", letterSpacing: "0.1em" }}>• 8 Min Read</span>
          </div>
          <h1 style={{
            fontFamily: "'Libre Caslon Text', serif",
            fontSize: "clamp(28px, 5vw, 58px)",
            color: COLORS.onSurface, fontWeight: 400, lineHeight: 1.1,
            maxWidth: "900px", letterSpacing: "-0.02em", marginBottom: "36px",
          }}>
            The Nuclear Renaissance: BRICS Nations and the Future of Zero-Emission Energy
          </h1>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHgdhDghxTXPR9RIhzOiFm2O0EeapPJzRVZSesPTcCRv3KxDwfZ6pAa3YuCHg82Kk6n3eIO3C5aceSnlRkuF73dOmZlm18SbOEkLN592o5g-lNP20u2tQmXJcdNN5MGgvx3LTzqg7PHwnDcqUaHQiWcl5f72J_dmXmuWMOppuLx4O9GniJ4FFhvTlIek7mHeR6DRI8eS18ARz8j0F9r-5UHgpk_fTZh4GKBX2T90kJnIerYrwoMxDpxysnNUsVgw841b6PdOiDmuM"
              alt="Author"
              style={{ width: "56px", height: "56px", objectFit: "cover", filter: "grayscale(60%) brightness(0.75)", border: `1px solid ${COLORS.outlineVariant}` }}
            />
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: COLORS.onSurface, textTransform: "uppercase", letterSpacing: "0.1em" }}>Dr. Alistair Thorne</div>
              <div style={{ fontFamily: "'Hanken Grotesk', sans-serif", fontSize: "13px", color: COLORS.onSurfaceVariant, fontStyle: "italic" }}>Senior Geopolitical Analyst, BRICSZ Intelligence</div>
            </div>
          </div>
        </div>
      </section>

      {/* Article body */}
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "48px clamp(20px, 5vw, 80px)", display: "grid", gridTemplateColumns: "40px 1fr 280px", gap: "48px", alignItems: "start" }} className="article-layout">

        {/* Social sidebar */}
        <aside style={{ position: "sticky", top: "80px", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px" }} className="article-sidebar">
          {["🔖", "↗", "💬"].map((icon, i) => (
            <button key={i} style={{ background: "none", border: "none", fontSize: "18px", color: COLORS.onSurfaceVariant, cursor: "pointer", opacity: 0.7 }}>{icon}</button>
          ))}
          <div style={{ width: "1px", height: "60px", background: COLORS.outlineVariant }} />
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: COLORS.onSurfaceVariant, writingMode: "vertical-rl", letterSpacing: "0.15em", textTransform: "uppercase" }}>Scroll to Explore</span>
        </aside>

        {/* Main text */}
        <article>
          <div style={{ fontFamily: "'Hanken Grotesk', sans-serif", fontSize: "clamp(17px, 1.8vw, 20px)", color: "rgba(226,226,226,0.9)", lineHeight: 1.7, letterSpacing: "-0.01em" }}>
            <p style={{ marginBottom: "28px", position: "relative" }}>
              <span style={{
                float: "left", fontFamily: "'Libre Caslon Text', serif",
                fontSize: "80px", lineHeight: "60px",
                paddingRight: "12px", paddingTop: "6px",
                color: COLORS.amber,
              }}>T</span>
              he global energy map is being redrawn, and at the heart of this transformation lies a profound return to the most stable of low-carbon power sources: nuclear fission. While Western Europe remains locked in a fractious debate over decommissioning legacy plants, the BRICS nations—led by China, Russia, and India—are aggressively scaling up their domestic and export nuclear capabilities, positioning themselves as the new masters of the atomic century.
            </p>
            <p style={{ marginBottom: "28px" }}>
              This shift is not merely environmental; it is a calculated geopolitical maneuver. For Moscow, Rosatom has become a primary tool of soft power diplomacy, securing long-term influence through the construction of VVER reactors across the Global South. For Beijing, the Hualong One reactor represents a technological leap that challenges long-standing American and French hegemony in high-precision engineering.
            </p>

            {/* Blockquote */}
            <blockquote style={{
              borderLeft: `4px solid ${COLORS.amber}`,
              paddingLeft: "28px", paddingTop: "8px", paddingBottom: "8px",
              margin: "48px 0",
            }}>
              <span style={{ fontFamily: "'Libre Caslon Text', serif", fontSize: "clamp(20px, 2.5vw, 28px)", fontStyle: "italic", color: COLORS.amber, display: "block", lineHeight: 1.35, marginBottom: "16px" }}>
                "Nuclear energy is no longer a localized utility; it is the fundamental currency of national sovereignty in a post-carbon era."
              </span>
              <cite style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: COLORS.onSurface, letterSpacing: "0.1em", textTransform: "uppercase", fontStyle: "normal" }}>— Intelligence Memorandum #842</cite>
            </blockquote>

            <p style={{ marginBottom: "28px" }}>
              Recent satellite data obtained by BRICSZ Intelligence suggests that the commissioning of the Xudabao and Tianwan units is running ahead of schedule, potentially adding 4.8 gigawatts of capacity to the grid by Q3 2025. This acceleration is mirrored in India's ambitious Three-Stage program, which seeks to leverage the nation's massive thorium reserves, bypassing the uranium scarcity that has historically hampered its strategic autonomy.
            </p>

            {/* Inline figure */}
            <figure style={{ margin: "48px 0" }}>
              <div style={{ border: `1px solid ${COLORS.outlineVariant}`, overflow: "hidden", position: "relative" }}>
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBp_2jwOREHkodHRT2jkYECxvRVxq0fxWLg7ZjA_I6wOO0L__1ITDwzJUsWT65DduovLrhmhBcW00addE6y-jNagrdli9xasO6ujY13S2FuuoHiLlWh56pwjPOO5zOPoXYURMVAyV_0vcmql_9OFQVTocB_fItHZIAnkcRKRC14efrYy_-lbdLrdcJKXKzlipUsR0e9jb99rM8maPYKUNVBT_vq4zGm9xLWht2vwbGblyJq4dA7twvOB-FZNZWdtglz2S5mWyEe90k"
                  alt="ROSATOM VVER-1200 construction site"
                  style={{ width: "100%", aspectRatio: "21/9", objectFit: "cover", display: "block", filter: "grayscale(50%) brightness(0.5)" }}
                />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px", background: "linear-gradient(to top, rgba(18,20,20,0.95), transparent)" }}>
                  <figcaption style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: COLORS.onSurfaceVariant, textTransform: "uppercase", letterSpacing: "0.15em" }}>
                    Fig 1.2: Nighttime infrared imagery of the Rosatom VVER-1200 construction site. (Source: BRICSZ Satellite Network)
                  </figcaption>
                </div>
              </div>
            </figure>

            <p style={{ marginBottom: "28px" }}>
              The economic implications are equally staggering. The shift toward a nuclear-centric base load allows these economies to decouple growth from fossil fuel price volatility, providing a massive competitive advantage to their industrial sectors. As the BRICS block expands to include energy-rich nations like Egypt and the UAE, the synergy between capital, technology, and strategic patience is creating an unassailable lead in the future global energy market.
            </p>
            <p style={{ marginBottom: "28px" }}>
              However, this renaissance is not without its critics. Concerns regarding waste management and the potential for dual-use technology proliferation remain high on the agenda of the IAEA. Yet, the prevailing sentiment in the corridors of power in Brasilia and Pretoria remains clear: the cost of energy poverty far outweighs the risks of atomic advancement.
            </p>
          </div>

          {/* Tags */}
          <div style={{ marginTop: "60px", paddingTop: "32px", borderTop: `1px solid ${COLORS.outlineVariant}`, display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {["#AtomicDiplomacy", "#ChinaRising", "#Rosatom", "#EnergySecurity"].map(tag => (
              <span key={tag} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", padding: "6px 12px", border: `1px solid ${COLORS.outlineVariant}`, color: COLORS.onSurfaceVariant, textTransform: "uppercase", letterSpacing: "0.08em", cursor: "pointer" }}>{tag}</span>
            ))}
          </div>
        </article>

        {/* Right sidebar */}
        <aside style={{ position: "sticky", top: "80px" }} className="article-right-sidebar">
          <div style={{ marginBottom: "32px" }}>
            <h3 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: COLORS.amber, textTransform: "uppercase", letterSpacing: "0.18em", borderBottom: `1px solid ${COLORS.outlineVariant}`, paddingBottom: "12px", marginBottom: "20px" }}>Market Intelligence</h3>
            {[
              { name: "Shanghai Composite", val: "+1.24%", up: true },
              { name: "MOEX Russia", val: "-0.42%", up: false },
              { name: "Nifty 50", val: "+0.89%", up: true },
              { name: "Brent Crude", val: "$82.45", up: false },
            ].map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid rgba(85,67,54,0.3)` }}>
                <span style={{ fontFamily: "'Hanken Grotesk', sans-serif", fontSize: "13px", fontWeight: 600, color: COLORS.onSurface }}>{m.name}</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: m.up ? "#4ade80" : "#f87171" }}>{m.val}</span>
              </div>
            ))}
          </div>

          <div style={{ background: COLORS.surfaceHigh, padding: "20px", border: `1px solid rgba(217,119,6,0.3)`, marginBottom: "32px" }}>
            <h4 style={{ fontFamily: "'Libre Caslon Text', serif", fontSize: "18px", color: COLORS.onSurface, fontWeight: 400, marginBottom: "8px" }}>The Morning Dispatch</h4>
            <p style={{ fontFamily: "'Hanken Grotesk', sans-serif", fontSize: "13px", color: COLORS.onSurfaceVariant, lineHeight: 1.6, marginBottom: "16px" }}>Daily intelligence briefings at 06:00 UTC.</p>
            <input type="email" placeholder="Institutional Email" style={{
              width: "100%", background: "transparent",
              border: "none", borderBottom: `1px solid ${COLORS.outline}`,
              color: COLORS.onSurface, fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px", padding: "8px 0", outline: "none",
              marginBottom: "12px", boxSizing: "border-box",
            }} />
            <button style={{
              width: "100%", background: COLORS.amber, border: "none",
              color: "#1a0a00", fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px", letterSpacing: "0.18em", fontWeight: 700,
              padding: "10px", cursor: "pointer", textTransform: "uppercase",
            }}>Request Briefing</button>
          </div>
        </aside>
      </section>

      {/* Related Articles */}
      <section style={{ background: COLORS.surfaceLow, padding: "80px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 clamp(20px, 5vw, 80px)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderBottom: `1px solid ${COLORS.outlineVariant}`, paddingBottom: "20px", marginBottom: "48px" }}>
            <h2 style={{ fontFamily: "'Libre Caslon Text', serif", fontSize: "28px", color: COLORS.onSurface, fontWeight: 400 }}>Recommended Intelligence</h2>
            <a href="#" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: COLORS.amber, textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase", display: "flex", alignItems: "center", gap: "4px" }}>View All Dossiers →</a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "32px" }} className="recs-grid">
            {[
              { cat: "Finance", title: "The De-Dollarization Trap: Real-time Data from the Central Bank of Russia", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTzdGivoXgaAWzLBM81D1xKgGXQpuVI33AdVZV7nnzD4EOXgYbp1whkBzx6eTmkZDw0RqjxkPCzOlOe6q28toy8ESxYOWMeBq6EktvGoZIxr5BPXdJ6sGPM85zUteutmH2XtFsl0cISoM9AOsRwD9epFtIVklgn2RcwWhBsnNeDfRUs8W0rqMXD-hq3bNIwC1TdHBd7VShFRFWUmau2b7oaOnS4AKtytTZ0ayDJTvJIQ4GGc6pCGnPdEUoiasOb-28ayAMkK7e_Zo" },
              { cat: "Trade", title: "New Silk Road 2.0: Beijing's Hidden Infrastructure Spend in 2024", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvl_rAvEHKlTfT99vaXs8xp232gwXtqNQCwgcfs8NmENYL76UKcLzzjy8DTVbWCLU5Y2FxFNJBmASjqKnQp04Ijf6uiW3YXgYMBF4dTeHtktxXnUX1u-bJMwLly0fRf3F_FwzU2H7RJYPuwSoNcUhz3oWlexvH1jUdfRQ90nRu2RRdmK33_glXQ2Am5G79BdGPsBgjovGtSS6MDCBFNqCccEkyTCWsX0YoCnseBvhvjVhaWwi-CexrnmI1qWfthByN4IUsem71yqU" },
              { cat: "Cyber Intelligence", title: "Satellite Wars: How India is Challenging the GPS Monolith", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRB457eIxLHCJ7cYxwBgIJJwsul-0tigD-kJBoNhmLPGySVGzOJtBkL_wP0oDD81cG0OzAMgaIpV3qV_2Ik3Xc5XelQsChyYZnr_9MEHlXi05ujsHiUWv1dLhK6CXvQ-jF1tcAB2lYxrlUAwJzObq1o_UQksejTHdDnqyqXCuGaskNRrw584mkN9X_KRXOHMcWSnIJamkMfdLoxPpbfzBkXTHH8QO1vC0xmtMhO0NWe0d61FzRTtIUSlNW0WWzPmy_bsyFZ8B3yTg" },
            ].map((r, i) => (
              <div key={i} style={{ cursor: "pointer" }}>
                <div style={{ overflow: "hidden", border: `1px solid ${COLORS.outlineVariant}`, marginBottom: "20px", aspectRatio: "16/9" }}>
                  <img src={r.img} alt={r.title} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(60%) brightness(0.75)", transition: "all 0.5s", display: "block" }} />
                </div>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: COLORS.amber, textTransform: "uppercase", letterSpacing: "0.14em", display: "block", marginBottom: "8px" }}>{r.cat}</span>
                <h3 style={{ fontFamily: "'Libre Caslon Text', serif", fontSize: "20px", color: COLORS.onSurface, fontWeight: 400, lineHeight: 1.3 }}>{r.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .article-layout { grid-template-columns: 1fr !important; }
          .article-sidebar { display: none !important; }
          .article-right-sidebar { display: none !important; }
          .recs-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 1024px) {
          .recs-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </main>
  );
}

export default function App() {
  const [screen, setScreen] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) containerRef.current.scrollTop = 0;
  }, [screen]);

  return (
    <div id="app-container" ref={containerRef} style={{
      background: COLORS.surface,
      color: COLORS.onSurface,
      minHeight: "100vh",
      fontFamily: "'Hanken Grotesk', sans-serif",
      overflowX: "hidden",
      overflowY: "auto",
      height: "100vh",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Hanken+Grotesk:wght@300;400;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      <Ticker />
      <Nav screen={screen} setScreen={setScreen} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      {screen === "home" && <HomeScreen setScreen={setScreen} />}
      {screen === "article" && <ArticleScreen setScreen={setScreen} />}
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        ::selection { background: #D97706; color: #0c0f0f; }
        a { color: inherit; }
        button { font-family: inherit; }
        input::placeholder { color: rgba(219,194,176,0.4); }
      `}</style>
    </div>
  );
}
