import { useState, useEffect } from "react";

const TEAMS = [
  { code: "ARI", name: "Diamondbacks", city: "Arizona", div: "NL West", color: "#A71930" },
  { code: "ATL", name: "Braves", city: "Atlanta", div: "NL East", color: "#CE1141" },
  { code: "BAL", name: "Orioles", city: "Baltimore", div: "AL East", color: "#DF4601" },
  { code: "BOS", name: "Red Sox", city: "Boston", div: "AL East", color: "#BD3039" },
  { code: "CHC", name: "Cubs", city: "Chicago", div: "NL Central", color: "#0E3386" },
  { code: "CHW", name: "White Sox", city: "Chicago", div: "AL Central", color: "#27251F" },
  { code: "CIN", name: "Reds", city: "Cincinnati", div: "NL Central", color: "#C6011F" },
  { code: "CLE", name: "Guardians", city: "Cleveland", div: "AL Central", color: "#00385D" },
  { code: "COL", name: "Rockies", city: "Colorado", div: "NL West", color: "#33006F" },
  { code: "DET", name: "Tigers", city: "Detroit", div: "AL Central", color: "#0C2340" },
  { code: "HOU", name: "Astros", city: "Houston", div: "AL West", color: "#EB6E1F" },
  { code: "KC",  name: "Royals", city: "Kansas City", div: "AL Central", color: "#004687" },
  { code: "LAA", name: "Angels", city: "Los Angeles", div: "AL West", color: "#BA0021" },
  { code: "LAD", name: "Dodgers", city: "Los Angeles", div: "NL West", color: "#005A9C" },
  { code: "MIA", name: "Marlins", city: "Miami", div: "NL East", color: "#00A3E0" },
  { code: "MIL", name: "Brewers", city: "Milwaukee", div: "NL Central", color: "#12284B" },
  { code: "MIN", name: "Twins", city: "Minnesota", div: "AL Central", color: "#002B5C" },
  { code: "NYM", name: "Mets", city: "New York", div: "NL East", color: "#FF5910" },
  { code: "NYY", name: "Yankees", city: "New York", div: "AL East", color: "#0C2340" },
  { code: "OAK", name: "Athletics", city: "Oakland", div: "AL West", color: "#003831" },
  { code: "PHI", name: "Phillies", city: "Philadelphia", div: "NL East", color: "#E81828" },
  { code: "PIT", name: "Pirates", city: "Pittsburgh", div: "NL Central", color: "#FDB827" },
  { code: "SD",  name: "Padres", city: "San Diego", div: "NL West", color: "#2F241D" },
  { code: "SEA", name: "Mariners", city: "Seattle", div: "AL West", color: "#0C2C56" },
  { code: "SF",  name: "Giants", city: "San Francisco", div: "NL West", color: "#FD5A1E" },
  { code: "STL", name: "Cardinals", city: "St. Louis", div: "NL Central", color: "#C41E3A" },
  { code: "TB",  name: "Rays", city: "Tampa Bay", div: "AL East", color: "#092C5C" },
  { code: "TEX", name: "Rangers", city: "Texas", div: "AL West", color: "#003278" },
  { code: "TOR", name: "Blue Jays", city: "Toronto", div: "AL East", color: "#134A8E" },
  { code: "WSH", name: "Nationals", city: "Washington", div: "NL East", color: "#AB0003" },
];

const STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Newsreader:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@500;700&display=swap');

.dd-root { font-family: 'Newsreader', Georgia, serif; }
.dd-display { font-family: 'Big Shoulders Display', Impact, sans-serif; letter-spacing: 0.01em; }
.dd-mono { font-family: 'JetBrains Mono', monospace; }

.dd-grain {
  background-image: radial-gradient(rgba(244,236,216,0.04) 1px, transparent 1px);
  background-size: 3px 3px;
}
.dd-stitch {
  background-image: repeating-linear-gradient(90deg, #c8102e 0 8px, transparent 8px 14px);
}
@keyframes dd-pulse {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}
.dd-loading-dot { animation: dd-pulse 1.4s infinite; }
.dd-loading-dot:nth-child(2) { animation-delay: 0.2s; }
.dd-loading-dot:nth-child(3) { animation-delay: 0.4s; }

@keyframes dd-fade-up {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}
.dd-fade { animation: dd-fade-up 0.6s ease-out both; }
`;

function TeamPicker({ side, value, onChange, label }) {
  const team = TEAMS.find(t => t.code === value);
  const accent = team?.color || "#c8102e";

  return (
    <div className="flex-1 min-w-0">
      <div className="dd-mono text-[10px] tracking-[0.3em] mb-3" style={{ color: '#a8a499' }}>
        {label}
      </div>
      <div
        className="relative p-6 border-2 rounded-sm overflow-hidden transition-colors"
        style={{ borderColor: accent, background: '#16161e' }}
      >
        <div
          className="absolute inset-0 opacity-15"
          style={{ background: `linear-gradient(135deg, ${accent} 0%, transparent 60%)` }}
        />
        <div className="relative">
          <div
            className="dd-display font-black text-7xl md:text-8xl leading-[0.85] mb-1"
            style={{ color: accent }}
          >
            {team?.code}
          </div>
          <div className="dd-display font-extrabold text-2xl md:text-3xl uppercase mb-1" style={{ color: '#f4f0e6' }}>
            {team?.name}
          </div>
          <div className="text-sm italic mb-5" style={{ color: '#a8a499' }}>
            {team?.city} · {team?.div}
          </div>
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full dd-mono text-xs uppercase tracking-wider px-3 py-2.5 border rounded-sm focus:outline-none cursor-pointer"
            style={{ background: '#0a0a0f', borderColor: '#2a2a35', color: '#f4f0e6' }}
          >
            {TEAMS.map(t => (
              <option key={t.code} value={t.code}>{t.city} {t.name}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

function StatRow({ label, a, b, accentA, accentB }) {
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-center py-3 border-b" style={{ borderColor: '#2a2a35' }}>
      <div className="dd-mono text-sm font-bold text-right" style={{ color: accentA }}>{a || '—'}</div>
      <div className="dd-mono text-[10px] tracking-[0.25em] uppercase text-center" style={{ color: '#a8a499' }}>
        {label}
      </div>
      <div className="dd-mono text-sm font-bold text-left" style={{ color: accentB }}>{b || '—'}</div>
    </div>
  );
}

function ConfidenceBar({ confidence, winnerColor }) {
  return (
    <div className="w-full">
      <div className="flex justify-between dd-mono text-[10px] tracking-[0.25em] uppercase mb-2" style={{ color: '#a8a499' }}>
        <span>Toss-up</span>
        <span>Confidence {confidence}%</span>
        <span>Lock</span>
      </div>
      <div className="h-3 rounded-sm overflow-hidden" style={{ background: '#0a0a0f' }}>
        <div
          className="h-full transition-all duration-1000"
          style={{
            width: `${confidence}%`,
            background: `linear-gradient(90deg, ${winnerColor}80, ${winnerColor})`
          }}
        />
      </div>
    </div>
  );
}

export default function App() {
  const [teamA, setTeamA] = useState("NYY");
  const [teamB, setTeamB] = useState("LAD");
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [statusMsg, setStatusMsg] = useState("");

  useEffect(() => {
    if (!loading) return;
    const messages = [
      "Pulling current standings…",
      "Reviewing last 10 games…",
      "Checking head-to-head history…",
      "Scouting probable pitchers…",
      "Comparing lineups…",
      "Running the numbers…"
    ];
    let i = 0;
    setStatusMsg(messages[0]);
    const id = setInterval(() => {
      i = (i + 1) % messages.length;
      setStatusMsg(messages[i]);
    }, 2200);
    return () => clearInterval(id);
  }, [loading]);

  const teamAObj = TEAMS.find(t => t.code === teamA);
  const teamBObj = TEAMS.find(t => t.code === teamB);

  const analyze = async () => {
    if (teamA === teamB) {
      setError("Pick two different teams.");
      return;
    }
    setLoading(true);
    setError(null);
    setAnalysis(null);

    const aName = `${teamAObj.city} ${teamAObj.name}`;
    const bName = `${teamBObj.city} ${teamBObj.name}`;
    const today = new Date().toISOString().split("T")[0];

    const prompt = `You are an MLB analyst. Today is ${today}. Use web search to find the most current 2026 MLB season information for a hypothetical matchup between the ${aName} and the ${bName}.

Research and report on:
1. Each team's current 2026 season win-loss record and division standing
2. Each team's record over their last 10 games
3. Head-to-head record between these two teams in the 2026 season (if they have played)
4. Each team's likely starting pitcher in their next game and that pitcher's 2026 stats (ERA, W-L, WHIP)
5. Each team's top 2-3 offensive performers in 2026 with key stats (AVG, HR, RBI or OPS)
6. Any major injuries impacting either team right now
7. Each team's clear strengths and weaknesses

Then predict who would win a single game between them played today.

Respond with ONLY a valid JSON object — no markdown fences, no preamble, no explanation outside the JSON. Use this exact schema:

{
  "teamA": {
    "code": "${teamA}",
    "record": "W-L like '52-38'",
    "lastTen": "like '7-3'",
    "standing": "like '1st in AL East'",
    "runsPerGame": "like '5.2'",
    "teamERA": "like '3.45'",
    "probablePitcher": "Name (W-L, ERA)",
    "topHitters": ["Name (.302, 22 HR)", "Name (.288, 18 HR)", "Name (.275, 15 HR)"],
    "strengths": ["short phrase", "short phrase"],
    "weaknesses": ["short phrase", "short phrase"]
  },
  "teamB": { same shape with code "${teamB}" },
  "headToHead": "1-2 sentence summary of season series",
  "winner": "${teamA}" or "${teamB}",
  "confidence": integer 50 to 90,
  "verdict": "1 short sentence stating the prediction",
  "reasoning": "2-3 sentences explaining the key factors driving the prediction",
  "keyFactors": ["bullet 1", "bullet 2", "bullet 3"]
}

If the 2026 season has not started or specific data is unavailable, use the most recent available data and note it in the verdict. Do not invent statistics.`;

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 3000,
          messages: [{ role: "user", content: prompt }],
          tools: [{ type: "web_search_20250305", name: "web_search" }]
        })
      });

      if (!response.ok) throw new Error(`API error: ${response.status}`);
      const data = await response.json();

      const text = data.content
        .filter(b => b.type === "text")
        .map(b => b.text)
        .join("\n")
        .trim();

      const cleaned = text.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
      const match = cleaned.match(/\{[\s\S]*\}/);
      if (!match) throw new Error("Could not parse analysis response.");
      const parsed = JSON.parse(match[0]);
      setAnalysis(parsed);
    } catch (e) {
      setError(e.message || "Something went wrong analyzing the matchup.");
    } finally {
      setLoading(false);
    }
  };

  const winnerObj = analysis ? TEAMS.find(t => t.code === analysis.winner) : null;
  const loserObj = analysis ? TEAMS.find(t => t.code === (analysis.winner === teamA ? teamB : teamA)) : null;

  return (
    <div className="dd-root min-h-screen w-full" style={{ background: '#0a0a0f', color: '#f4f0e6' }}>
      <style>{STYLE}</style>

      <div className="dd-grain min-h-screen px-4 md:px-10 py-10">
        {/* HEADER */}
        <header className="max-w-6xl mx-auto mb-12">
          <div className="flex items-center gap-3 mb-3">
            <div className="dd-stitch h-[3px] flex-1" />
            <div className="dd-mono text-[10px] tracking-[0.4em] uppercase" style={{ color: '#d4a84b' }}>
              The Diamond Dossier
            </div>
            <div className="dd-stitch h-[3px] flex-1" />
          </div>
          <h1 className="dd-display font-black text-5xl md:text-7xl leading-none text-center uppercase">
            Matchup <span style={{ color: '#c8102e' }}>Oracle</span>
          </h1>
          <p className="text-center mt-3 italic max-w-xl mx-auto" style={{ color: '#a8a499' }}>
            Pick any two clubs. We pull live records, recent form, head-to-heads, and probable arms — then call the game.
          </p>
        </header>

        {/* TEAM SELECTORS */}
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-5 items-stretch">
            <TeamPicker side="a" value={teamA} onChange={setTeamA} label="Home / Visitor 01" />
            <div className="flex md:flex-col items-center justify-center px-2">
              <div className="dd-display font-black text-5xl md:text-6xl" style={{ color: '#d4a84b' }}>VS</div>
            </div>
            <TeamPicker side="b" value={teamB} onChange={setTeamB} label="Home / Visitor 02" />
          </div>

          {/* ANALYZE BUTTON */}
          <div className="mt-8 flex justify-center">
            <button
              onClick={analyze}
              disabled={loading}
              className="dd-display font-black text-2xl uppercase tracking-wider px-10 py-4 border-2 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                background: loading ? '#16161e' : '#c8102e',
                borderColor: '#c8102e',
                color: loading ? '#c8102e' : '#f4f0e6'
              }}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  Calling the Game
                  <span className="dd-loading-dot">·</span>
                  <span className="dd-loading-dot">·</span>
                  <span className="dd-loading-dot">·</span>
                </span>
              ) : "Predict the Winner"}
            </button>
          </div>

          {loading && (
            <div className="text-center mt-4 dd-mono text-xs tracking-widest uppercase" style={{ color: '#a8a499' }}>
              {statusMsg}
            </div>
          )}

          {error && (
            <div className="mt-6 p-4 border-2 dd-mono text-sm text-center" style={{ borderColor: '#c8102e', background: 'rgba(200,16,46,0.1)', color: '#f4f0e6' }}>
              {error}
            </div>
          )}
        </div>

        {/* ANALYSIS RESULT */}
        {analysis && winnerObj && (
          <div className="max-w-6xl mx-auto mt-12 space-y-8">

            {/* VERDICT BANNER */}
            <div className="dd-fade relative p-8 border-2 overflow-hidden" style={{ borderColor: winnerObj.color, background: '#16161e' }}>
              <div
                className="absolute inset-0 opacity-20"
                style={{ background: `radial-gradient(circle at top right, ${winnerObj.color}, transparent 60%)` }}
              />
              <div className="relative">
                <div className="dd-mono text-[10px] tracking-[0.4em] uppercase mb-3" style={{ color: '#d4a84b' }}>
                  The Verdict
                </div>
                <div className="flex flex-wrap items-baseline gap-3 mb-4">
                  <span className="dd-display font-black text-6xl md:text-7xl uppercase" style={{ color: winnerObj.color }}>
                    {winnerObj.name}
                  </span>
                  <span className="dd-display font-bold text-2xl uppercase" style={{ color: '#a8a499' }}>
                    take it
                  </span>
                </div>
                <p className="text-lg leading-relaxed mb-5" style={{ color: '#f4f0e6' }}>
                  {analysis.verdict}
                </p>
                <ConfidenceBar confidence={analysis.confidence} winnerColor={winnerObj.color} />
              </div>
            </div>

            {/* TAPE OF THE TAPE */}
            <div className="dd-fade" style={{ animationDelay: '0.1s' }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="dd-stitch h-[2px] flex-1" />
                <div className="dd-display font-extrabold text-xl uppercase tracking-widest" style={{ color: '#d4a84b' }}>
                  Tale of the Tape
                </div>
                <div className="dd-stitch h-[2px] flex-1" />
              </div>
              <div className="p-6 border" style={{ borderColor: '#2a2a35', background: '#16161e' }}>
                <div className="grid grid-cols-[1fr_auto_1fr] gap-4 pb-4 mb-2 border-b-2" style={{ borderColor: '#d4a84b' }}>
                  <div className="dd-display font-black text-2xl text-right" style={{ color: teamAObj.color }}>{teamAObj.code}</div>
                  <div className="dd-mono text-xs tracking-widest" style={{ color: '#a8a499' }}>STAT</div>
                  <div className="dd-display font-black text-2xl text-left" style={{ color: teamBObj.color }}>{teamBObj.code}</div>
                </div>
                <StatRow label="Record" a={analysis.teamA.record} b={analysis.teamB.record} accentA={teamAObj.color} accentB={teamBObj.color} />
                <StatRow label="Last 10" a={analysis.teamA.lastTen} b={analysis.teamB.lastTen} accentA={teamAObj.color} accentB={teamBObj.color} />
                <StatRow label="Standing" a={analysis.teamA.standing} b={analysis.teamB.standing} accentA={teamAObj.color} accentB={teamBObj.color} />
                <StatRow label="Runs / Game" a={analysis.teamA.runsPerGame} b={analysis.teamB.runsPerGame} accentA={teamAObj.color} accentB={teamBObj.color} />
                <StatRow label="Team ERA" a={analysis.teamA.teamERA} b={analysis.teamB.teamERA} accentA={teamAObj.color} accentB={teamBObj.color} />
              </div>
            </div>

            {/* PROBABLE STARTERS */}
            <div className="dd-fade grid md:grid-cols-2 gap-5" style={{ animationDelay: '0.2s' }}>
              {[
                { obj: teamAObj, data: analysis.teamA },
                { obj: teamBObj, data: analysis.teamB }
              ].map(({ obj, data }) => (
                <div key={obj.code} className="p-5 border-l-4" style={{ borderColor: obj.color, background: '#16161e' }}>
                  <div className="dd-mono text-[10px] tracking-[0.3em] uppercase mb-2" style={{ color: '#a8a499' }}>
                    Probable Starter
                  </div>
                  <div className="dd-display font-black text-xl uppercase mb-4" style={{ color: '#f4f0e6' }}>
                    {data.probablePitcher}
                  </div>
                  <div className="dd-mono text-[10px] tracking-[0.3em] uppercase mb-2" style={{ color: '#a8a499' }}>
                    Top Bats
                  </div>
                  <ul className="space-y-1.5">
                    {data.topHitters?.map((h, i) => (
                      <li key={i} className="dd-mono text-sm" style={{ color: '#f4f0e6' }}>
                        <span style={{ color: obj.color }}>·</span> {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* STRENGTHS & WEAKNESSES */}
            <div className="dd-fade grid md:grid-cols-2 gap-5" style={{ animationDelay: '0.3s' }}>
              {[
                { obj: teamAObj, data: analysis.teamA },
                { obj: teamBObj, data: analysis.teamB }
              ].map(({ obj, data }) => (
                <div key={obj.code} className="p-5 border" style={{ borderColor: '#2a2a35', background: '#16161e' }}>
                  <div className="dd-display font-black text-lg uppercase mb-4" style={{ color: obj.color }}>
                    {obj.city} {obj.name}
                  </div>
                  <div className="mb-4">
                    <div className="dd-mono text-[10px] tracking-[0.3em] uppercase mb-2" style={{ color: '#7da57d' }}>
                      ↑ Strengths
                    </div>
                    <ul className="space-y-1">
                      {data.strengths?.map((s, i) => (
                        <li key={i} className="text-sm italic" style={{ color: '#f4f0e6' }}>— {s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="dd-mono text-[10px] tracking-[0.3em] uppercase mb-2" style={{ color: '#c8102e' }}>
                      ↓ Weaknesses
                    </div>
                    <ul className="space-y-1">
                      {data.weaknesses?.map((s, i) => (
                        <li key={i} className="text-sm italic" style={{ color: '#f4f0e6' }}>— {s}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* HEAD TO HEAD */}
            <div className="dd-fade p-6 border" style={{ borderColor: '#d4a84b', background: '#16161e', animationDelay: '0.4s' }}>
              <div className="dd-mono text-[10px] tracking-[0.3em] uppercase mb-2" style={{ color: '#d4a84b' }}>
                Season Series
              </div>
              <p className="text-base leading-relaxed" style={{ color: '#f4f0e6' }}>
                {analysis.headToHead}
              </p>
            </div>

            {/* REASONING */}
            <div className="dd-fade p-7 border-2" style={{ borderColor: '#2a2a35', background: '#16161e', animationDelay: '0.5s' }}>
              <div className="dd-display font-black text-2xl uppercase mb-4" style={{ color: '#d4a84b' }}>
                Why {winnerObj.name} Win
              </div>
              <p className="text-base leading-relaxed mb-5" style={{ color: '#f4f0e6' }}>
                {analysis.reasoning}
              </p>
              <div className="dd-mono text-[10px] tracking-[0.3em] uppercase mb-3" style={{ color: '#a8a499' }}>
                Key Factors
              </div>
              <ul className="space-y-2">
                {analysis.keyFactors?.map((f, i) => (
                  <li key={i} className="flex gap-3 items-start text-sm" style={{ color: '#f4f0e6' }}>
                    <span className="dd-mono font-bold pt-0.5" style={{ color: winnerObj.color }}>0{i + 1}</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* FOOTER STITCH */}
            <div className="pt-6 text-center">
              <div className="dd-stitch h-[3px] mb-3" />
              <div className="dd-mono text-[10px] tracking-[0.4em] uppercase italic" style={{ color: '#a8a499' }}>
                Predictions are entertainment — baseball does what it wants.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
