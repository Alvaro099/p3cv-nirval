import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import char1 from "./assets/about1.webp";
import char2 from "./assets/about2.png";
import char3 from "./assets/about3.webp";
import bgVideo from "./assets/aboutmemenu.mp4";

const CHARS = [char1, char2, char3];

const REVEAL_CONTENT = [
  {
    upper: ["nombre : Nirval", "edad:27", "TEKKEN 8 , 2XKO , MORTAL KOMBAT , STREET FIGHTER 6, AVATAR LEGENDS"],
    lower: "RELATOR DE FIGHTING GAMES / TO",
  },
  {
    upper: [
      "jpop , jrock , metal , hiperpop , pop, punk , postpunk",
    ],
    lower: "Bajista por diversion, subo covers a veces asi que veanlos.",
  },
  {
    upper: [
      "Fanatico de los FGs, mi saga favorita es Mortal Kombat pero le agarre amor a TEKKEN. Desde chico me criaron los RTS como Starcraft y Age of Empire. Mi primer consola fue un Sega genesis",
    ],
    lower: "Los invito a agregarme a steam (? : N1rval",
  },
];

const ROLES = [
  { text: "LIU", color: "#e8c100", bg: "rgba(232,193,0,0.12)", border: "rgba(232,193,0,0.5)" },
  { text: "SCORPION", color: "#4a8fff", bg: "rgba(74,143,255,0.12)", border: "rgba(74,143,255,0.5)" },
  { text: "SUB-ZERO", color: "#4a8fff", bg: "rgba(74,143,255,0.12)", border: "rgba(74,143,255,0.5)" },
];

const ITEMS = [
  { id: "about-me", label: "SOBRE MI" },
  { id: "music", label: "MUSICA" },
  { id: "games", label: "JUEGOS DE ESTE AÑO" },
];

export default function AboutMe() {
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowUp") setActive(i => Math.max(0, i - 1));
      if (e.key === "ArrowDown") setActive(i => Math.min(ITEMS.length - 1, i + 1));
      if (e.key === "Enter") setRevealed(true);
      if (e.key === "ArrowRight") setRevealed(true);
      if (e.key === "ArrowLeft") {
        if (revealed) setRevealed(false);
        else navigate(-1);
      }
      if (e.key === "Escape" || e.key === "Backspace") navigate(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, navigate, revealed]);

  return (
    <div id="menu-screen" className="aboutme-page">
      <video src={bgVideo} autoPlay loop muted playsInline />

      <button
        className={`back-arrow-btn${mounted ? " mounted" : ""}`}
        onClick={() => {
          if (revealed) setRevealed(false);
          else navigate(-1);
        }}
      >
        <span className="back-arrow-icon">◄</span>
        <span className="back-arrow-text">{revealed ? "CERRAR INFO" : "VOLVER AL MENÚ"}</span>
      </button>

      {revealed && <div key={`dim-${active}`} className="sc-dim" />}
      {revealed && (
        <div
          key={`panel-${active}`}
          className={`sc-reveal-panel${mounted ? " mounted" : ""}`}
          style={{ pointerEvents: "all", cursor: "pointer" }}
          onClick={() => setRevealed(false)}
        >
          <div className="sc-reveal-upper-bar">
            {REVEAL_CONTENT[active].upper.map((line) => (
              <div className="sc-reveal-upper-line" key={line}>{line}</div>
            ))}
          </div>
          <div className="sc-reveal-lower-bar">{REVEAL_CONTENT[active].lower}</div>
        </div>
      )}
      {revealed && (
        <div key={`nav-${active}`} className="sc-right-nav">
          <span className="sc-nav-arrow left">◄</span>
          <span className="sc-nav-btn">L1</span>
          <span className="sc-nav-dot" />
          <span className="sc-nav-btn">R1</span>
          <span className="sc-nav-arrow right">►</span>
        </div>
      )}

      <div className="sc-root" role="navigation">
        {ITEMS.map((item, i) => (
          <div
            key={item.id}
            className={`sc-bar-outer${active === i ? " active" : ""}${mounted ? " mounted" : ""}`}
            onClick={() => {
              setActive(i);
              setRevealed(true);
            }}
            onMouseEnter={() => {
              setActive(i);
            }}
          >
            <div className="sc-bar-red" />
            <div className="sc-bar">
              <img className="sc-char" src={CHARS[i]} alt="" />
              <div className="sc-bar-fill" />
              <div className="sc-bar-shade" />
              <div className="sc-bar-content">
                <div className="sc-role">{ROLES[i].text}</div>
                <div className="sc-main">
                  <div className="sc-main-top">
                    <div className="sc-label">{item.label}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={`sc-footer${mounted ? " mounted" : ""}`}>
        <div className="sc-footer-row"><span className="sc-footer-key">↑↓</span><span>SELECCIONAR</span></div>
        <div className="sc-footer-row"><span className="sc-footer-key">↵</span><span>MOSTRAR</span></div>
        <div className="sc-footer-row"><span className="sc-footer-key">ESC</span><span>ATRAS</span></div>
      </div>
    </div>
  );
}
