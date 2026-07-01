"use client";
import { useState } from "react";

const NICHES = [
  { id: "gaming", label: "Gaming", colors: ["#7C3AED","#EC4899","#06B6D4"], emoji: "🎮" },
  { id: "tech", label: "Tech", colors: ["#3B82F6","#1E293B","#F8FAFC"], emoji: "💻" },
  { id: "cooking", label: "Cooking", colors: ["#EA580C","#FCD34D","#7C2D12"], emoji: "🍳" },
  { id: "finance", label: "Finance", colors: ["#047857","#F59E0B","#1E293B"], emoji: "💰" },
  { id: "fitness", label: "Fitness", colors: ["#DC2626","#000000","#F8FAFC"], emoji: "💪" },
  { id: "vlog", label: "Vlog", colors: ["#F472B6","#8B5CF6","#FDE68A"], emoji: "📹" },
  { id: "education", label: "Education", colors: ["#2563EB","#F8FAFC","#FCD34D"], emoji: "📚" },
  { id: "reaction", label: "Reaction", colors: ["#EF4444","#FBBF24","#000000"], emoji: "😱" },
  { id: "music", label: "Music", colors: ["#7C3AED","#EC4899","#000000"], emoji: "🎵" },
  { id: "beauty", label: "Beauty", colors: ["#F9A8D4","#FDE68A","#F5F5F4"], emoji: "💄" },
];

export default function Home() {
  const [step, setStep] = useState(0);
  const [topic, setTopic] = useState("");
  const [titles, setTitles] = useState<string[]>([]);
  const [selectedTitle, setSelectedTitle] = useState("");
  const [niche, setNiche] = useState("");
  const [overlayText, setOverlayText] = useState("");
  const [hasFace, setHasFace] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [generating, setGenerating] = useState(false);

  const generateTitles = async () => {
    if (!topic.trim()) return;
    setGenerating(true);
    try {
      const res = await fetch("/api/titles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });
      const data = await res.json();
      setTitles(data.titles || [
        `${topic} — The Complete Guide`,
        `I Tested ${topic} for 30 Days`,
        `${topic}: What Nobody Tells You`,
        `Why ${topic} Changes Everything`,
        `The Truth About ${topic}`,
      ]);
    } catch {
      setTitles([
        `${topic} — The Complete Guide`,
        `I Tested ${topic} for 30 Days`,
        `${topic}: What Nobody Tells You`,
        `Why ${topic} Changes Everything`,
        `The Truth About ${topic}`,
      ]);
    }
    setGenerating(false);
    setStep(1);
  };

  const steps = [
    { label: "Topic", icon: "💡" },
    { label: "Title", icon: "✍️" },
    { label: "Niche", icon: "🎯" },
    { label: "Generate", icon: "⚡" },
    { label: "Review", icon: "📊" },
    { label: "Export", icon: "📥" },
  ];

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white font-sans">
      {/* Header */}
      <div className="border-b border-slate-800 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-400 flex items-center justify-center text-[#0B0F1A] font-extrabold text-sm">T</div>
          <span className="font-bold text-base tracking-tight">Thumbnail AI</span>
          <span className="text-[10px] px-1.5 py-0.5 bg-slate-800 rounded text-slate-500 font-semibold">BETA</span>
        </div>
      </div>

      {/* Progress */}
      <div className="flex justify-center gap-1 py-4 border-b border-slate-800">
        {steps.map((s, i) => (
          <div key={i} onClick={() => i < step && setStep(i)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${i === step ? "bg-slate-800 text-white font-bold" : i < step ? "text-white cursor-pointer" : "text-slate-600"}`}>
            <span className="text-sm">{s.icon}</span><span>{s.label}</span>
            {i < steps.length - 1 && <span className="text-slate-700 ml-1">→</span>}
          </div>
        ))}
      </div>

      <div className="max-w-[900px] mx-auto px-5 py-6">

        {/* STEP 0: Topic */}
        {step === 0 && (
          <div className="text-center pt-10">
            <h1 className="text-3xl font-extrabold mb-2 tracking-tight">More clicks start here.</h1>
            <p className="text-slate-400 text-sm mb-8">Enter your video topic. We'll generate titles, then thumbnails designed to earn clicks.</p>
            <div className="flex gap-2.5 max-w-[500px] mx-auto">
              <input value={topic} onChange={e => setTopic(e.target.value)}
                onKeyDown={e => e.key === "Enter" && generateTitles()}
                placeholder="e.g., iPhone 16 review, sourdough bread..."
                className="flex-1 px-4 py-3.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:border-amber-400" />
              <button onClick={generateTitles} disabled={!topic.trim() || generating}
                className={`px-6 py-3.5 rounded-xl font-bold text-sm ${topic.trim() ? "bg-amber-400 text-[#0B0F1A] cursor-pointer" : "bg-slate-700 text-slate-500"}`}>
                {generating ? "..." : "Next →"}
              </button>
            </div>
          </div>
        )}

        {/* STEP 1: Titles */}
        {step === 1 && (
          <div>
            <h2 className="text-xl font-bold mb-1 tracking-tight">Choose a title for "{topic}"</h2>
            <p className="text-slate-400 text-xs mb-5">Pick one or write your own.</p>
            <div className="flex flex-col gap-2">
              {titles.map((t, i) => (
                <button key={i} onClick={() => { setSelectedTitle(t); setStep(2); }}
                  className="p-3.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm text-left hover:border-amber-400 transition-all">
                  {t}
                </button>
              ))}
            </div>
            <input value={selectedTitle} onChange={e => setSelectedTitle(e.target.value)}
              placeholder="Or write your own title..."
              className="w-full mt-4 px-4 py-3.5 rounded-xl bg-[#0F172A] border border-slate-700 text-white text-sm outline-none" />
            {selectedTitle && (
              <button onClick={() => setStep(2)}
                className="mt-2.5 px-5 py-2.5 rounded-lg bg-amber-400 text-[#0B0F1A] font-bold text-xs cursor-pointer">
                Use this title →
              </button>
            )}
          </div>
        )}

        {/* STEP 2: Niche */}
        {step === 2 && (
          <div>
            <h2 className="text-xl font-bold mb-1 tracking-tight">What niche is this for?</h2>
            <p className="text-slate-400 text-xs mb-5">This adjusts colors and style to match your niche.</p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {NICHES.map(n => (
                <button key={n.id} onClick={() => { setNiche(n.id); setStep(3); }}
                  className={`p-4 rounded-xl border-2 flex flex-col items-center gap-1.5 transition-all ${niche === n.id ? "bg-slate-800/50 border-amber-400" : "bg-slate-800 border-slate-700 hover:border-slate-500"}`}>
                  <span className="text-2xl">{n.emoji}</span>
                  <span className="text-xs font-semibold">{n.label}</span>
                  <div className="flex gap-1">{n.colors.map((c,i) => <div key={i} className="w-3 h-3 rounded-sm" style={{background:c}} />)}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: Generate */}
        {step === 3 && (
          <div>
            <h2 className="text-xl font-bold mb-1 tracking-tight">Customize & Generate</h2>
            <p className="text-slate-400 text-xs mb-5">Add text overlay and face, then generate.</p>
            <div className="grid grid-cols-2 gap-4 mb-5">
              <div>
                <label className="text-[10px] text-slate-400 font-semibold block mb-1.5">TEXT OVERLAY</label>
                <input value={overlayText} onChange={e => setOverlayText(e.target.value)} maxLength={30}
                  placeholder="e.g., SHOCKING RESULTS"
                  className="w-full px-3.5 py-3 rounded-lg bg-[#0F172A] border border-slate-700 text-white text-sm outline-none" />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 font-semibold block mb-1.5">FACE PHOTO</label>
                <button onClick={() => setHasFace(!hasFace)}
                  className={`w-full px-3.5 py-3 rounded-lg text-sm text-left ${hasFace ? "bg-slate-800/50 border border-amber-400 text-amber-400" : "bg-[#0F172A] border border-slate-700 text-slate-400"}`}>
                  {hasFace ? "✅ Face added" : "📷 Upload face (optional)"}
                </button>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-800 mb-5 text-xs text-slate-400">
              <strong className="text-white">Title:</strong> {selectedTitle}<br />
              <strong className="text-white">Niche:</strong> {NICHES.find(n => n.id === niche)?.label}
              {overlayText && <><br /><strong className="text-white">Text:</strong> {overlayText}</>}
            </div>
            <button onClick={() => { setGenerating(true); setTimeout(() => { setGenerating(false); setStep(4); }, 2000); }}
              disabled={generating}
              className={`w-full py-4 rounded-xl font-extrabold text-base tracking-tight ${generating ? "bg-slate-700 text-slate-400" : "bg-gradient-to-r from-amber-400 to-amber-500 text-[#0B0F1A] cursor-pointer"}`}>
              {generating ? "⚡ Generating 4 variants..." : "Generate Thumbnails →"}
            </button>
          </div>
        )}

        {/* STEP 4: Review */}
        {step === 4 && (
          <div>
            <h2 className="text-xl font-bold mb-1 tracking-tight">Choose your thumbnail</h2>
            <p className="text-slate-400 text-xs mb-5">Select a variant, then export.</p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[0,1,2,3].map(v => {
                const nicheData = NICHES.find(n => n.id === niche) || NICHES[0];
                const grads = [`linear-gradient(135deg,${nicheData.colors[0]}ee,${nicheData.colors[1]}dd)`,`linear-gradient(to right,${nicheData.colors[1]}ee,${nicheData.colors[0]}cc)`,`radial-gradient(circle at 30% 50%,${nicheData.colors[0]}dd,${nicheData.colors[1]}ee)`,`linear-gradient(to bottom,${nicheData.colors[2]}cc,${nicheData.colors[0]}ee)`];
                return (
                  <div key={v} onClick={() => setSelectedVariant(v)}
                    className={`aspect-video rounded-xl overflow-hidden relative cursor-pointer transition-all ${selectedVariant === v ? "ring-2 ring-amber-400 ring-offset-2 ring-offset-[#0B0F1A]" : "opacity-80 hover:opacity-100"}`}
                    style={{background: grads[v]}}>
                    <div className="absolute inset-0 flex items-end p-3">
                      <span className="text-white font-extrabold text-sm drop-shadow-lg" style={{textShadow:"2px 2px 8px rgba(0,0,0,0.8)"}}>
                        {overlayText || selectedTitle?.split(" ").slice(0,4).join(" ")}
                      </span>
                    </div>
                    <div className="absolute top-2 right-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-full font-semibold">V{v+1}</div>
                  </div>
                );
              })}
            </div>
            <div className="flex gap-2.5">
              <button onClick={() => setStep(3)} className="flex-1 py-3.5 rounded-xl bg-slate-800 border border-slate-700 text-white font-semibold text-sm">🔄 Regenerate</button>
              <button onClick={() => setStep(5)} className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-[#0B0F1A] font-extrabold text-sm">Export V{selectedVariant+1} →</button>
            </div>
          </div>
        )}

        {/* STEP 5: Export */}
        {step === 5 && (
          <div className="text-center pt-10">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mx-auto mb-4 text-3xl">✅</div>
            <h2 className="text-2xl font-extrabold mb-2 tracking-tight">Thumbnail Ready</h2>
            <p className="text-slate-400 text-sm mb-6">1280×720 PNG · YouTube-optimized</p>
            <div className="flex gap-2.5 justify-center">
              <button className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-[#0B0F1A] font-extrabold text-sm">📥 Download PNG</button>
              <button className="px-7 py-3.5 rounded-xl bg-slate-800 border border-slate-700 text-white font-semibold text-sm">📋 Copy</button>
            </div>
            <button onClick={() => { setStep(0); setTopic(""); setSelectedTitle(""); setNiche(""); setOverlayText(""); }}
              className="mt-5 px-5 py-2.5 rounded-lg border border-slate-700 text-slate-400 text-xs cursor-pointer">
              ← Create Another
            </button>
          </div>
        )}
      </div>
    </div>
  );
}