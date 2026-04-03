import { useState, useEffect } from "react";

/* ─── GOOGLE FONTS ─────────────────────────────────────────────────────── */
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;600;700;900&display=swap');
    * { font-family: 'DM Sans', sans-serif; }
    .bebas { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.04em; }
    @keyframes shimmer {
      0%,100% { opacity:1; } 50% { opacity:.5; }
    }
    @keyframes popIn {
      0% { transform: scale(0.7); opacity:0; }
      80% { transform: scale(1.05); }
      100% { transform: scale(1); opacity:1; }
    }
    @keyframes slideUp {
      from { transform: translateY(30px); opacity:0; }
      to   { transform: translateY(0); opacity:1; }
    }
    @keyframes shake {
      0%,100% { transform: translateX(0); }
      20%,60% { transform: translateX(-6px); }
      40%,80% { transform: translateX(6px); }
    }
    @keyframes glow {
      0%,100% { box-shadow: 0 0 12px 2px rgba(250,200,0,0.4); }
      50%      { box-shadow: 0 0 28px 6px rgba(250,200,0,0.9); }
    }
    @keyframes pulse-red {
      0%,100% { box-shadow: 0 0 12px 2px rgba(220,38,38,0.4); }
      50%      { box-shadow: 0 0 28px 6px rgba(220,38,38,0.9); }
    }
    @keyframes twist-glow {
      0%,100% { box-shadow: 0 0 12px 2px rgba(16,185,129,0.4); }
      50%      { box-shadow: 0 0 36px 10px rgba(16,185,129,0.9); }
    }
    .anim-pop    { animation: popIn .4s cubic-bezier(.22,1,.36,1) both; }
    .anim-slide  { animation: slideUp .35s ease both; }
    .anim-shake  { animation: shake .4s ease; }
    .anim-glow   { animation: glow 1.4s ease-in-out infinite; }
    .anim-pulse-red { animation: pulse-red 1.2s ease-in-out infinite; }
    .anim-twist  { animation: twist-glow 1.2s ease-in-out infinite; }
    .anim-shimmer { animation: shimmer 1.5s ease-in-out infinite; }
  `}</style>
);

/* ─── QUESTIONS ─────────────────────────────────────────────────────────── */
const MAIN_Q = [
  // REGULAR ──────────────────────────────────────────────────────────────
  { type:"regular", pts:1,
    q:"Club Wyndham Nashville sits right on the banks of what river?",
    opts:["Mississippi River","Tennessee River","Cumberland River","Ohio River"], ans:2,
    fact:"The Cumberland River winds right past the resort — stunning views from those balconies!" },
  { type:"regular", pts:1,
    q:"How far is Club Wyndham Nashville from Opry Mills Mall?",
    opts:["5 miles","1 mile","10 miles","3 miles"], ans:1,
    fact:"Just 1 mile away — one of the biggest outlet malls in America is basically in the resort's backyard!" },
  { type:"regular", pts:1,
    q:"How many swimming pools does Club Wyndham Nashville have?",
    opts:["One","Four","Three","Two"], ans:2,
    fact:"Three pools PLUS a soothing outdoor hot tub. You've got options!" },
  // MAC ATTACK 1 ──────────────────────────────────────────────────────────
  { type:"mac", pts:3,
    q:"Top country superstars don't actually live IN Nashville proper — they live in two nearby affluent suburbs. Which ones?",
    opts:["Murfreesboro & Gallatin","Brentwood & Franklin","Hendersonville & Goodlettsville","Nolensville & Spring Hill"], ans:1,
    fact:"Tim McGraw, Faith Hill, and dozens of stars call Brentwood & Franklin home — not Nashville itself. The locals call it 'Celeb Row'!" },
  // REGULAR ──────────────────────────────────────────────────────────────
  { type:"regular", pts:1,
    q:"What famous dinner showboat is just about 1 mile from Club Wyndham?",
    opts:["Delta Queen","General Jackson","River Queen","Mississippi Belle"], ans:1,
    fact:"The General Jackson Showboat offers live country entertainment AND dinner on the Cumberland River. A Nashville classic!" },
  { type:"regular", pts:1,
    q:"Nashville holds what unique title in the world of music creation?",
    opts:["Song Capital of America","Melody Town USA","Songwriting Capital of the World","Tune City"], ans:2,
    fact:"Songwriters fly in from every corner of the globe just to write here. The magic is REAL!" },
  { type:"regular", pts:1,
    q:"Nashville's legendary intimate venue known for 'in the round' songwriter performances is called what?",
    opts:["The Ryman Auditorium","Bluebird Cafe","Station Inn","3rd & Lindsley"], ans:1,
    fact:"At the Bluebird Cafe, songwriters sit in a circle and share the stories BEHIND their songs. A young Taylor Swift was discovered right here!" },
  // SAVVAGE 1 ─────────────────────────────────────────────────────────────
  { type:"savvage", pts:5,
    q:"Chet Atkins — legendary guitarist who INVENTED the 'Nashville Sound' — was born in the SAME tiny Tennessee town Kenny Chesney grew up in. Name that town.",
    opts:["Gallatin, TN","Tullahoma, TN","Luttrell, TN","Cookeville, TN"], ans:2,
    fact:"Luttrell, TN — population under 1,000! This tiny dot on the map produced TWO of country music's most defining legends. Wild, right?" },
  // REGULAR ──────────────────────────────────────────────────────────────
  { type:"regular", pts:1,
    q:"Rolling Stone magazine gave Nashville what prestigious honor?",
    opts:["Country Capital of the World","Best Music Scene","America's Music Town","Greatest City for Sound"], ans:1,
    fact:"Rolling Stone officially declared Nashville the 'Best Music Scene.' And it's not just country — rock, pop, blues, and classical all thrive here!" },
  { type:"regular", pts:1,
    q:"The Grand Ole Opry is America's longest-running what?",
    opts:["TV show","Radio show","Music festival","Theater production"], ans:1,
    fact:"Over 100 years of continuous live radio production — still broadcast live every single week!" },
  { type:"regular", pts:1,
    q:"Nashville's Broadway honky tonks offer free live music how many days a year?",
    opts:["About 200 days","Weekends only","365 days a year","About 300 days"], ans:2,
    fact:"365 days a year — zero cover charge! Music City absolutely never takes a day off." },
  // MAC ATTACK 2 ──────────────────────────────────────────────────────────
  { type:"mac", pts:3,
    q:"Nashville's legendary Music Row empire of recording studios and record labels is centered around which two avenues?",
    opts:["1st & 2nd Ave","8th & 9th Ave","16th & 17th Avenues South","Broadway & Commerce"], ans:2,
    fact:"Music Row on 16th & 17th Avenues South is where Elvis, Dolly, Johnny Cash — and literally thousands of legends — recorded their greatest hits!" },
  // REGULAR ──────────────────────────────────────────────────────────────
  { type:"regular", pts:1,
    q:"How many total suites does Club Wyndham Nashville have?",
    opts:["150","250","392","500"], ans:2,
    fact:"392 spacious suites — each with a full kitchen, private bedroom, AND washer/dryer. It's basically a home away from home!" },
  { type:"regular", pts:1,
    q:"Grand Old Golf, Games & GoKarts is how far from Club Wyndham?",
    opts:["5 miles away","2 miles away","0.6 miles away","4 miles away"], ans:2,
    fact:"Less than a mile away! Perfect for a little post-trivia friendly rivalry on the go-kart track!" },
  // SAVVAGE 2 ─────────────────────────────────────────────────────────────
  { type:"savvage", pts:5,
    q:"The Ryman Auditorium — Nashville's 'Mother Church of Country Music' — was NOT built as a music hall. What was it originally built as?",
    opts:["A railroad depot","A gospel tabernacle / church","A federal courthouse","A cotton warehouse"], ans:1,
    fact:"Captain Tom Ryman built it as the Union Gospel Tabernacle in 1892 after a religious awakening. Country music's greatest shrine was built by total accident!" },
];

/* ─── NASHVILLE TWIST CATEGORIES ────────────────────────────────────────── */
const TWIST_CATS = [
  { id:"music_row", emoji:"🎸", name:"Music Row", desc:"Deep Nashville music history",
    bg:"linear-gradient(135deg,#7e22ce,#3b0764)",
    qs:[
      { q:"Dolly Parton's 'I Will Always Love You' was written as a farewell to which Nashville mogul she was leaving?",
        opts:["Chet Atkins","Porter Wagoner","Owen Bradley","Roy Acuff"], ans:1,
        fact:"Dolly wrote it to say goodbye to Porter Wagoner when she left his TV show. He reportedly cried the first time he heard it!" },
      { q:"Songwriter J.J. Cale wrote two massive rock classics that Eric Clapton made famous. Which pair is correct?",
        opts:["Crossroads & Layla","After Midnight & Cocaine","Wonderful Tonight & Tears in Heaven","White Room & Sunshine of Your Love"], ans:1,
        fact:"J.J. Cale was so laid-back he barely performed live — but Clapton's versions made him a Nashville legend!" },
      { q:"In what year did the Grand Ole Opry leave the Ryman Auditorium for its current home?",
        opts:["1965","1974","1982","1990"], ans:1,
        fact:"1974! The Ryman sat nearly abandoned for years before being restored. Now BOTH venues host incredible live shows!" },
    ]},
  { id:"hot_chicken", emoji:"🍗", name:"Hot Chicken Heat", desc:"Nashville food & fire culture",
    bg:"linear-gradient(135deg,#ea580c,#991b1b)",
    qs:[
      { q:"Nashville Hot Chicken was reportedly invented as REVENGE. What did the scorned woman do to get back at her man?",
        opts:["Burned down his restaurant","Loaded his fried chicken with cayenne to punish him","Quit cooking for him forever","Sold his recipe to a competitor"], ans:1,
        fact:"Thornton Prince's girlfriend made it blazing hot to punish him for staying out all night... but he LOVED it and opened Prince's Hot Chicken Shack!" },
      { q:"Which Nashville restaurant is historically credited as the ORIGINAL creator of Hot Chicken — dating to the 1930s?",
        opts:["Hattie B's","Bolton's Spicy Chicken","Prince's Hot Chicken Shack","Party Fowl"], ans:2,
        fact:"Prince's Hot Chicken Shack — the OG legend since the 1930s. Still serving it just like the original!" },
      { q:"Nashville Hot Chicken is traditionally served on top of what two things?",
        opts:["A biscuit and honey","White bread and dill pickles","A waffle and maple syrup","Cornbread and coleslaw"], ans:1,
        fact:"White bread and pickles! The bread soaks up all those glorious spicy drippings. NEVER skip the bread — that's the move!" },
    ]},
  { id:"honky_tonk", emoji:"🤠", name:"Honky Tonk Heroes", desc:"Broadway bars & nightlife",
    bg:"linear-gradient(135deg,#d97706,#92400e)",
    qs:[
      { q:"Tootsie's Orchid Lounge on Broadway — legendary hangout for Opry performers — is instantly recognizable because of what?",
        opts:["A giant neon guitar sign","It's painted bright purple","It has sawdust floors","It has a rooftop stage"], ans:1,
        fact:"Bright purple — impossible to miss! Willie Nelson, Kris Kristofferson, and Patsy Cline all hung out there. Willie got his first big break nearby!" },
      { q:"Nashville's historic Hatch Show Print, famous for concert posters of every legend from Hank Williams to Beyoncé, has been operating since what decade?",
        opts:["1890s","1920s","1950s","1970s"], ans:0,
        fact:"Hatch Show Print opened in 1879! It's the oldest continuously operating print shop in America — still hand-printing posters today!" },
      { q:"Nashville has over how many live music venues spread across the city?",
        opts:["50+","100+","180+","300+"], ans:2,
        fact:"Over 180 live music venues! More per capita than almost anywhere on Earth. If you can't find live music in Nashville, you're not even trying!" },
    ]},
  { id:"titans", emoji:"🏈", name:"Titans Territory", desc:"Nashville sports & legends",
    bg:"linear-gradient(135deg,#1d4ed8,#1e3a8a)",
    qs:[
      { q:"Before becoming the Tennessee Titans, the team played in Houston under what beloved old name?",
        opts:["Houston Texans","Houston Oilers","Tennessee Eagles","Music City Ballers"], ans:1,
        fact:"The Houston Oilers moved to Nashville in 1997, briefly played as the Tennessee Oilers, then became the Titans in 1999!" },
      { q:"The famous 'Music City Miracle' in the 2000 NFL playoffs kept the Titans alive with what kind of insane play?",
        opts:["A 60-yard field goal","A lateral pass returned 75 yards for a TD","A blocked punt for a TD","A last-second Hail Mary"], ans:1,
        fact:"Lorenzo Neal → Frank Wycheck lateral → Kevin Dyson, 75 yards for a TD! Bills fans are STILL upset about this one, 25 years later!" },
      { q:"Nashville's Bridgestone Arena is home to which NHL team, known for one of the LOUDEST fan bases in all of hockey?",
        opts:["Nashville Predators","Tennessee Wild","Music City Pucks","Nashville Knights"], ans:0,
        fact:"The Nashville Predators! Their fans throw catfish on the ice and are routinely rated the loudest, most electric crowd in the entire NHL!" },
    ]},
];

/* ─── COMPONENT ─────────────────────────────────────────────────────────── */
export default function WyndhamTrivia() {
  const [phase, setPhase] = useState("start");
  const [mainIdx, setMainIdx] = useState(0);
  const [scores, setScores] = useState({ P1: 0, P2: 0 });
  const [activeP, setActiveP] = useState("P1");
  const [revealed, setRevealed] = useState(false);
  const [chosen, setChosen] = useState(null);
  const [wrongShake, setWrongShake] = useState(false);
  // Twist state
  const [twistActive, setTwistActive] = useState(false);
  const [twistCat, setTwistCat] = useState(null);
  const [twistQIdx, setTwistQIdx] = useState(0);
  const [pendingTwist, setPendingTwist] = useState(null); // player who won it
  const [twistWinner, setTwistWinner] = useState(null);

  const getQ = () => {
    if (twistActive && twistCat && twistQIdx < 3)
      return { ...twistCat.qs[twistQIdx], type: "twist", pts: 1 };
    return MAIN_Q[mainIdx] || null;
  };

  const q = getQ();
  const toggleP = () => setActiveP(p => p === "P1" ? "P2" : "P1");

  const choose = (i) => {
    if (revealed || !q) return;
    setChosen(i);
    setRevealed(true);
    if (i === q.ans) {
      setScores(s => ({ ...s, [activeP]: s[activeP] + q.pts }));
      if (q.type === "mac" || q.type === "savvage") setPendingTwist(activeP);
    } else {
      setWrongShake(true);
      setTimeout(() => setWrongShake(false), 500);
    }
  };

  const next = () => {
    setRevealed(false);
    setChosen(null);
    if (pendingTwist) {
      setTwistWinner(pendingTwist);
      setPendingTwist(null);
      setPhase("twist_reveal");
      return;
    }
    if (twistActive) {
      if (twistQIdx + 1 >= 3) {
        setTwistActive(false); setTwistCat(null); setTwistQIdx(0);
        if (mainIdx + 1 >= MAIN_Q.length) { setPhase("final"); return; }
        setMainIdx(i => i + 1);
      } else { setTwistQIdx(i => i + 1); }
    } else {
      if (mainIdx + 1 >= MAIN_Q.length) { setPhase("final"); return; }
      setMainIdx(i => i + 1);
    }
    toggleP();
  };

  const pickTwist = (cat) => {
    setTwistCat(cat); setTwistActive(true);
    setTwistQIdx(0); setTwistWinner(null);
    setRevealed(false); setChosen(null);
    setPhase("question");
  };

  const skipTwist = () => {
    setTwistWinner(null);
    setRevealed(false); setChosen(null);
    if (mainIdx + 1 >= MAIN_Q.length) { setPhase("final"); return; }
    setMainIdx(i => i + 1);
    toggleP();
    setPhase("question");
  };

  const reset = () => {
    setPhase("start"); setMainIdx(0);
    setScores({ P1:0, P2:0 }); setActiveP("P1");
    setRevealed(false); setChosen(null);
    setTwistActive(false); setTwistCat(null); setTwistQIdx(0);
    setPendingTwist(null); setTwistWinner(null);
  };

  // ── Styling helpers ──
  const typeConfig = {
    regular: { headerBg:"#1d4ed8", label:"", ptsText:"1 PT",    cardBg:"#fff",       accentColor:"#1d4ed8" },
    mac:     { headerBg:"#d97706", label:"⚡ MAC ATTACK",  ptsText:"3 PTS",   cardBg:"#fffbeb",    accentColor:"#d97706" },
    savvage: { headerBg:"#991b1b", label:"💀 SAVVAGE",     ptsText:"5 PTS",   cardBg:"#fff1f2",    accentColor:"#dc2626" },
    twist:   { headerBg: twistCat ? "" : "#059669", label: twistCat ? `🌀 ${twistCat.name.toUpperCase()} TWIST` : "🌀 TWIST", ptsText:"1 PT", cardBg:"#ecfdf5", accentColor:"#059669" },
  };
  const tc = q ? (typeConfig[q.type] || typeConfig.regular) : typeConfig.regular;

  const optStyle = (i) => {
    const base = { borderRadius:16, padding:"12px 16px", fontSize:17, fontWeight:700, cursor:"pointer", transition:"all .18s", border:"2.5px solid", textAlign:"left" };
    if (!revealed) return { ...base, background:"#fff", borderColor:"#e2e8f0", color:"#1e293b" };
    if (i === q?.ans) return { ...base, background:"#16a34a", borderColor:"#15803d", color:"#fff" };
    if (i === chosen && i !== q?.ans) return { ...base, background:"#dc2626", borderColor:"#b91c1c", color:"#fff" };
    return { ...base, background:"#f1f5f9", borderColor:"#e2e8f0", color:"#94a3b8" };
  };

  const qLabel = twistActive
    ? `🌀 ${twistCat?.emoji} Twist Q${twistQIdx+1}/3`
    : `Q ${mainIdx+1} / ${MAIN_Q.length}`;

  const sorted = Object.entries(scores).sort((a,b)=>b[1]-a[1]);
  const tied = sorted[0][1] === sorted[1][1];
  const pNames = { P1:"Player 1", P2:"Player 2" };

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(160deg,#0a0f1e 0%,#0f1f3d 50%,#0a1628 100%)", display:"flex", flexDirection:"column", alignItems:"center", padding:"12px 16px 40px", boxSizing:"border-box" }}>
      <FontLoader />

      {/* ── TITLE ── */}
      <div style={{ textAlign:"center", paddingTop:8, paddingBottom:4 }}>
        <div className="bebas" style={{ fontSize: "clamp(28px,6vw,64px)", color:"#fff", lineHeight:1.1, letterSpacing:"0.06em", textShadow:"0 0 30px rgba(59,130,246,0.6)" }}>
          🌴 Club Wyndham Nashville Trivia
        </div>
        <div style={{ color:"#60a5fa", fontSize:13, marginTop:2, letterSpacing:"0.15em", textTransform:"uppercase" }}>
          Activities Department · Music City Edition
        </div>
      </div>

      {/* ── SCOREBOARD ── */}
      {phase !== "start" && (
        <div style={{ display:"flex", gap:12, margin:"10px 0" }}>
          {["P1","P2"].map(p => {
            const active = activeP === p && phase === "question";
            return (
              <div key={p} className={active ? "anim-glow" : ""}
                style={{ padding:"8px 24px", borderRadius:999, fontWeight:900, fontSize:20, border:`2.5px solid ${active?"#fbbf24":"#334155"}`, background:active?"#fbbf24":"#1e293b", color:active?"#0a0f1e":"#fff", transition:"all .3s", transform:active?"scale(1.08)":"scale(1)" }}>
                {pNames[p]}: {scores[p]}
              </div>
            );
          })}
        </div>
      )}

      {/* ══ START SCREEN ══ */}
      {phase === "start" && (
        <div className="anim-pop" style={{ background:"#fff", borderRadius:24, padding:"32px 28px", maxWidth:520, width:"100%", marginTop:16, boxShadow:"0 24px 80px rgba(0,0,0,0.5)" }}>
          <div style={{ fontSize:52, textAlign:"center" }}>🎯</div>
          <div className="bebas" style={{ fontSize:32, color:"#0f172a", textAlign:"center", lineHeight:1.1 }}>Club Wyndham Nashville</div>
          <div style={{ color:"#64748b", textAlign:"center", marginBottom:16, fontSize:14 }}>Music City Trivia Showdown — 2 Players</div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, marginBottom:14 }}>
            {[{bg:"#eff6ff",bc:"#bfdbfe",tc:"#1d4ed8",label:"Regular",sub:"1 Point"},
              {bg:"#fffbeb",bc:"#fde68a",tc:"#d97706",label:"⚡ Mac Attack",sub:"3 Points"},
              {bg:"#fff1f2",bc:"#fecdd3",tc:"#dc2626",label:"💀 Savvage",sub:"5 Points"}].map(x=>(
              <div key={x.label} style={{ background:x.bg, border:`2px solid ${x.bc}`, borderRadius:12, padding:"10px 8px", textAlign:"center" }}>
                <div style={{ fontWeight:900, color:x.tc, fontSize:13 }}>{x.label}</div>
                <div style={{ color:x.tc, fontSize:12, opacity:.8 }}>{x.sub}</div>
              </div>
            ))}
          </div>

          <div style={{ background:"#ecfdf5", border:"2px solid #6ee7b7", borderRadius:14, padding:"12px 14px", marginBottom:20 }}>
            <span style={{ fontWeight:900, color:"#065f46" }}>🌀 Nashville Twist</span>
            <span style={{ color:"#047857", fontSize:13 }}> — Win a Mac Attack or Savvage and unlock a special Nashville Category that hijacks the next 3 questions and changes the game!</span>
          </div>

          <button onClick={() => setPhase("question")}
            style={{ width:"100%", background:"#1d4ed8", color:"#fff", border:"none", borderRadius:999, padding:"14px 0", fontSize:22, fontWeight:900, cursor:"pointer", boxShadow:"0 8px 24px rgba(29,78,216,.5)" }}>
            LET'S GO! 🚀
          </button>
        </div>
      )}

      {/* ══ QUESTION SCREEN ══ */}
      {phase === "question" && q && (
        <div className="anim-slide" style={{ maxWidth:680, width:"100%", marginTop:8, borderRadius:24, overflow:"hidden", boxShadow:"0 24px 80px rgba(0,0,0,0.6)" }}>
          {/* Header band */}
          <div style={{ background: q.type === "twist" && twistCat ? twistCat.bg : tc.headerBg, padding:"10px 20px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <span style={{ color:"rgba(255,255,255,.8)", fontWeight:700, fontSize:13 }}>{qLabel}</span>
            {tc.label && (
              <span className={`bebas anim-shimmer`} style={{ color:"#fff", fontSize:22, letterSpacing:"0.08em" }}>{tc.label}</span>
            )}
            <span style={{ background:"rgba(255,255,255,.25)", color:"#fff", fontWeight:900, padding:"4px 12px", borderRadius:999, fontSize:13 }}>{tc.ptsText}</span>
          </div>

          {/* Card body */}
          <div style={{ background:tc.cardBg, padding:"20px 22px" }}>
            {/* Turn badge */}
            <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:12, alignItems:"center" }}>
              <span style={{ background:"#fef3c7", color:"#92400e", fontWeight:900, padding:"5px 14px", borderRadius:999, fontSize:14 }}>
                🎤 {pNames[activeP]}'s Turn
              </span>
              {twistActive && twistCat && (
                <span style={{ background:twistCat.bg, color:"#fff", fontWeight:700, padding:"4px 12px", borderRadius:999, fontSize:12 }}>
                  {twistCat.emoji} {twistCat.name} Twist Active
                </span>
              )}
            </div>

            {/* Question text */}
            <div className={`bebas ${q.type==="mac"||q.type==="savvage"?"anim-shimmer":""}`}
              style={{ fontSize:"clamp(18px,3.5vw,26px)", color:"#0f172a", marginBottom:18, lineHeight:1.25, letterSpacing:"0.02em" }}>
              {q.q}
            </div>

            {/* Options */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:16 }} className={wrongShake && chosen!==q?.ans ? "anim-shake":""}>
              {q.opts.map((opt, i) => (
                <button key={i} onClick={() => choose(i)} style={optStyle(i)}>
                  {opt}
                </button>
              ))}
            </div>

            {/* Reveal */}
            {revealed && (
              <div className="anim-slide" style={{ textAlign:"center" }}>
                <div style={{ fontSize:18, fontWeight:900, color: chosen===q.ans?"#16a34a":"#dc2626", marginBottom:4 }}>
                  {chosen===q.ans ? `✅ Correct! +${q.pts} pt${q.pts>1?"s":""}!` : `❌ Nope! Answer: ${q.opts[q.ans]}`}
                </div>
                <div style={{ color:"#64748b", fontSize:13, fontStyle:"italic", marginBottom:12 }}>💡 {q.fact}</div>
                {pendingTwist && (
                  <div className="anim-twist" style={{ background:"#d1fae5", border:"2.5px solid #10b981", borderRadius:16, padding:"10px 16px", marginBottom:12, fontWeight:900, color:"#065f46", fontSize:17 }}>
                    🌀 {pNames[pendingTwist]} unlocked the Nashville Twist!
                  </div>
                )}
                <button onClick={next}
                  style={{ background:tc.accentColor, color:"#fff", border:"none", borderRadius:999, padding:"10px 28px", fontSize:16, fontWeight:900, cursor:"pointer" }}>
                  {pendingTwist ? "Claim the Twist! 🌀" : mainIdx+1>=MAIN_Q.length&&!twistActive ? "See Results 🏆" : "Next →"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ══ TWIST REVEAL ══ */}
      {phase === "twist_reveal" && (
        <div className="anim-pop anim-twist" style={{ background:"linear-gradient(135deg,#059669,#0f766e)", borderRadius:28, padding:"36px 28px", maxWidth:480, width:"100%", textAlign:"center", marginTop:16, boxShadow:"0 24px 80px rgba(0,0,0,0.6)" }}>
          <div style={{ fontSize:64 }}>🌀</div>
          <div className="bebas" style={{ fontSize:48, color:"#fff", lineHeight:1, marginBottom:8 }}>Nashville Twist!</div>
          <div style={{ color:"#d1fae5", fontSize:18, marginBottom:6 }}>
            <strong style={{ color:"#fff" }}>{pNames[twistWinner]}</strong> gets to pick a Nashville Category!
          </div>
          <div style={{ color:"#a7f3d0", fontSize:14, marginBottom:24 }}>
            The next <strong>3 questions</strong> switch to the chosen category — totally changing the game!
          </div>
          <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
            <button onClick={() => setPhase("twist_pick")}
              style={{ background:"#fff", color:"#065f46", border:"none", borderRadius:999, padding:"12px 28px", fontSize:17, fontWeight:900, cursor:"pointer", boxShadow:"0 8px 24px rgba(0,0,0,.2)" }}>
              Pick Category! 🎯
            </button>
            <button onClick={skipTwist}
              style={{ background:"rgba(0,0,0,.3)", color:"#fff", border:"2px solid rgba(255,255,255,.3)", borderRadius:999, padding:"12px 20px", fontSize:15, fontWeight:700, cursor:"pointer" }}>
              Skip (coward 😄)
            </button>
          </div>
        </div>
      )}

      {/* ══ TWIST PICK ══ */}
      {phase === "twist_pick" && (
        <div style={{ maxWidth:640, width:"100%", marginTop:12 }}>
          <div className="bebas" style={{ fontSize:"clamp(22px,4vw,38px)", color:"#fff", textAlign:"center", marginBottom:4 }}>
            🌀 {pNames[twistWinner]}, Pick Your Category!
          </div>
          <div style={{ color:"#93c5fd", textAlign:"center", fontSize:13, marginBottom:16, letterSpacing:"0.1em", textTransform:"uppercase" }}>
            Next 3 questions will switch to your chosen topic
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
            {TWIST_CATS.map(cat => (
              <button key={cat.id} onClick={() => pickTwist(cat)} className="anim-pop"
                style={{ background:cat.bg, border:"none", borderRadius:22, padding:"22px 18px", textAlign:"left", cursor:"pointer", boxShadow:"0 8px 32px rgba(0,0,0,.4)", transition:"transform .18s" }}
                onMouseEnter={e=>e.currentTarget.style.transform="scale(1.04)"}
                onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
                <div style={{ fontSize:36, marginBottom:6 }}>{cat.emoji}</div>
                <div className="bebas" style={{ color:"#fff", fontSize:26, lineHeight:1 }}>{cat.name}</div>
                <div style={{ color:"rgba(255,255,255,.75)", fontSize:13, marginTop:4 }}>{cat.desc}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ══ FINAL SCOREBOARD ══ */}
      {phase === "final" && (
        <div className="anim-pop" style={{ background:"#fff", borderRadius:28, padding:"32px 28px", maxWidth:480, width:"100%", textAlign:"center", marginTop:16, boxShadow:"0 24px 80px rgba(0,0,0,.6)" }}>
          <div style={{ fontSize:60 }}>🏆</div>
          <div className="bebas" style={{ fontSize:40, color:"#0f172a", lineHeight:1.1 }}>Music City Showdown</div>
          <div className="bebas" style={{ fontSize:28, color:"#1d4ed8", marginBottom:16 }}>
            {tied ? "🤝 IT'S A TIE!" : `🥇 ${pNames[sorted[0][0]]} Wins Nashville!`}
          </div>
          {sorted.map(([p, pts], i) => (
            <div key={p} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 20px", marginBottom:10, borderRadius:16, background: i===0&&!tied?"#fefce8":"#f8fafc", border:`2px solid ${i===0&&!tied?"#fbbf24":"#e2e8f0"}` }}>
              <span style={{ fontWeight:900, fontSize:20, color:"#0f172a" }}>
                {i===0?(tied?"🤝":"🥇"):"🥈"} {pNames[p]}
              </span>
              <span className="bebas" style={{ fontSize:36, color:"#1d4ed8" }}>{pts} PTS</span>
            </div>
          ))}
          <button onClick={reset}
            style={{ marginTop:8, background:"#1d4ed8", color:"#fff", border:"none", borderRadius:999, padding:"13px 0", width:"100%", fontSize:20, fontWeight:900, cursor:"pointer", boxShadow:"0 8px 24px rgba(29,78,216,.4)" }}>
            Play Again! 🔄
          </button>
        </div>
      )}

      {/* ── LEGEND ── */}
      {phase === "question" && (
        <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginTop:12, justifyContent:"center" }}>
          {[["Regular","1 pt","#3b82f6"],["⚡ Mac Attack","3 pts","#f59e0b"],["💀 Savvage","5 pts","#ef4444"],["🌀 Twist","Category Switch!","#10b981"]].map(([l,s,c])=>(
            <span key={l} style={{ background:"rgba(255,255,255,.07)", color:"#fff", borderRadius:999, padding:"4px 12px", fontSize:12, fontWeight:700, border:`1px solid ${c}40` }}>
              <span style={{ color:c }}>{l}</span> = {s}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
