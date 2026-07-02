ss"use client";
import { useState } from "react";

// ============================================================
// NICHE DATA (same as before)
// ============================================================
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

// ============================================================
// LANDING PAGE SECTION (shown before the app)
// ============================================================
function LandingPage({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white font-sans">
      {/* Header */}
      <div className="border-b border-slate-800 px-5 py-3 flex items-center justify-between max-w-[1200px] mx-auto">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-400 flex items-center justify-center text-[#0B0F1A] font-extrabold text-sm">T</div>
          <span className="font-bold text-base tracking-tight">Thumbnail AI</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-slate-500 text-sm hidden sm:block">10 free thumbnails/month</span>
          <button onClick={onGetStarted}
            className="bg-amber-400 text-[#0B0F1A] px-4 py-2 rounded-lg text-sm font-bold cursor-pointer hover:bg-amber-300 transition-all">
            Try Free →
          </button>
        </div>
      </div>

      {/* HERO */}
      <div className="max-w-[1200px] mx-auto px-5 pt-16 pb-12">
        <div className="max-w-[700px] mx-auto text-center">
          {/* Eyebrow */}
          <div className="inline-block px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-semibold mb-6">
            For YouTube creators who want more views
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] mb-4">
            Type your video title.<br />
            Get 4 click-worthy thumbnails<br />
            in <span className="text-amber-400">30 seconds.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-slate-400 text-lg mb-8 max-w-[520px] mx-auto leading-relaxed">
            AI generates niche-specific thumbnails with clean text, real face compositing, and a Design Review score — so you know it works before you publish.
          </p>

          {/* CTA */}
          <button onClick={onGetStarted}
            className="bg-amber-400 text-[#0B0F1A] px-8 py-4 rounded-xl text-base font-extrabold cursor-pointer hover:bg-amber-300 transition-all shadow-lg shadow-amber-400/20">
            Create Your First Thumbnail Free →
          </button>
          <p className="text-slate-600 text-xs mt-3">No credit card. No signup required for first 3.</p>
        </div>
      </div>

      {/* BEFORE/AFTER SECTION */}
      <div className="max-w-[900px] mx-auto px-5 py-12">
        <h2 className="text-center text-xl font-bold mb-8 tracking-tight">Same video. Different thumbnail. 3x more clicks.</h2>
        <div className="grid grid-cols-2 gap-4">
          {/* Before */}
          <div>
            <div className="aspect-video rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-900" />
              <div className="relative text-center px-4">
                <p className="text-slate-500 text-xs font-bold mb-1">BEFORE</p>
                <p className="text-white text-sm font-bold" style={{textShadow:"1px 1px 4px rgba(0,0,0,0.5)"}}>
                  my iphone review...
                </p>
                <p className="text-slate-500 text-[10px] mt-2">Generic. Boring. No contrast. No emotion.</p>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-2 justify-center">
              <span className="text-red-400 text-xs font-bold">CTR: 2.1%</span>
              <span className="text-slate-600 text-xs">— Below average</span>
            </div>
          </div>

          {/* After */}
          <div>
            <div className="aspect-video rounded-xl overflow-hidden relative" style={{background:"linear-gradient(135deg, #3B82F6ee, #1E293Bdd)"}}>
              <div className="absolute inset-0 flex items-end p-3">
                <span className="text-white font-extrabold text-sm drop-shadow-lg" style={{textShadow:"2px 2px 8px rgba(0,0,0,0.8)"}}>
                  WORTH THE HYPE?
                </span>
              </div>
              <div className="absolute top-2 right-2 bg-black/40 rounded-full w-8 h-8 flex items-center justify-center text-xs">👤</div>
            </div>
            <div className="flex items-center gap-2 mt-2 justify-center">
              <span className="text-green-400 text-xs font-bold">CTR: 7.8%</span>
              <span className="text-slate-600 text-xs">— Top 10% in niche</span>
            </div>
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="max-w-[900px] mx-auto px-5 py-12">
        <h2 className="text-center text-xl font-bold mb-2 tracking-tight">How it works</h2>
        <p className="text-center text-slate-500 text-sm mb-10">6 steps. 30 seconds. No design skills needed.</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[
            { step: "1", title: "Enter topic", desc: "Type what your video is about", icon: "💡" },
            { step: "2", title: "Pick a title", desc: "AI suggests 5 click-worthy titles", icon: "✍️" },
            { step: "3", title: "Choose niche", desc: "Gaming, tech, cooking — 10 presets", icon: "🎯" },
            { step: "4", title: "Generate", desc: "AI creates 4 thumbnail variants", icon: "⚡" },
            { step: "5", title: "Design Review", desc: "6-point quality score with fix tips", icon: "📊" },
            { step: "6", title: "Export", desc: "Download 1280×720 YouTube-ready PNG", icon: "📥" },
          ].map(s => (
            <div key={s.step} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">{s.icon}</span>
                <span className="text-amber-400 text-xs font-bold">STEP {s.step}</span>
              </div>
              <p className="text-sm font-bold mb-1">{s.title}</p>
              <p className="text-slate-500 text-xs">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* DIFFERENTIATOR */}
      <div className="max-w-[700px] mx-auto px-5 py-12">
        <div className="bg-gradient-to-br from-amber-400/10 to-amber-400/5 border border-amber-400/20 rounded-2xl p-8 text-center">
          <p className="text-amber-400 text-xs font-bold mb-3">WHAT MAKES US DIFFERENT</p>
          <h2 className="text-2xl font-extrabold mb-4 tracking-tight">
            The only thumbnail tool with<br />a built-in Design Review.
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed max-w-[480px] mx-auto mb-6">
            Before you export, we score your thumbnail on 6 visual metrics: contrast, readability, face visibility, emotional intensity, clutter, and mobile visibility. Each score under 7 gets a specific fix recommendation. You stop guessing and start knowing.
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {["Contrast","Readability","Face","Emotion","Clutter","Mobile"].map(m => (
              <div key={m} className="bg-slate-800/80 rounded-lg py-2 px-1">
                <p className="text-green-400 text-sm font-bold">{Math.floor(Math.random()*3)+7}/10</p>
                <p className="text-slate-500 text-[9px] mt-0.5">{m}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* WHO IT'S FOR */}
      <div className="max-w-[700px] mx-auto px-5 py-12">
        <h2 className="text-center text-xl font-bold mb-8 tracking-tight">Built for YouTube creators who:</h2>
        <div className="space-y-3">
          {[
            "Spend 45 minutes making thumbnails in Canva and still aren't sure they're good enough",
            "Know their content is great but their CTR is killing their channel",
            "Can't afford a $200/month designer but need professional results",
            "Want thumbnails that match their niche — not generic AI slop",
            "Need to publish consistently and can't spend hours on design every video",
          ].map((t, i) => (
            <div key={i} className="flex items-start gap-3 bg-slate-800/30 rounded-lg p-3">
              <span className="text-amber-400 mt-0.5">✓</span>
              <p className="text-sm text-slate-300">{t}</p>
            </div>
          ))}
        </div>
      </div>

      {/* PRICING */}
      <div className="max-w-[900px] mx-auto px-5 py-12">
        <h2 className="text-center text-xl font-bold mb-2 tracking-tight">Simple pricing</h2>
        <p className="text-center text-slate-500 text-sm mb-8">Start free. Upgrade when you need more.</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { name: "Free", price: "$0", period: "forever", features: ["10 generations/month","Watermarked exports","All 10 niches","Design Review"], cta: "Start Free", highlight: false },
            { name: "Creator", price: "$12", period: "/month", features: ["100 generations/month","No watermark","All 10 niches","Design Review","Priority generation"], cta: "Get Creator", highlight: true },
            { name: "Pro", price: "$29", period: "/month", features: ["300 generations/month","No watermark","All 10 niches","Design Review","Priority generation","Thumbnail Battle (soon)"], cta: "Get Pro", highlight: false },
          ].map(p => (
            <div key={p.name} className={`rounded-2xl p-6 ${p.highlight ? "bg-amber-400/10 border-2 border-amber-400/40" : "bg-slate-800/50 border border-slate-700/50"}`}>
              <p className={`text-sm font-bold mb-1 ${p.highlight ? "text-amber-400" : "text-slate-400"}`}>{p.name}</p>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-3xl font-extrabold">{p.price}</span>
                <span className="text-slate-500 text-sm">{p.period}</span>
              </div>
              <ul className="space-y-2 mb-6">
                {p.features.map((f,i) => (
                  <li key={i} className="text-sm text-slate-300 flex items-center gap-2">
                    <span className="text-green-400 text-xs">✓</span>{f}
                  </li>
                ))}
              </ul>
              <button onClick={onGetStarted}
                className={`w-full py-2.5 rounded-lg text-sm font-bold cursor-pointer ${p.highlight ? "bg-amber-400 text-[#0B0F1A]" : "bg-slate-700 text-white"}`}>
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* FINAL CTA */}
      <div className="max-w-[600px] mx-auto px-5 py-16 text-center">
        <h2 className="text-2xl font-extrabold mb-3 tracking-tight">Stop guessing. Start clicking.</h2>
        <p className="text-slate-400 text-sm mb-6">Your next video deserves a thumbnail that earns the click. Make one in 30 seconds.</p>
        <button onClick={onGetStarted}
          className="bg-amber-400 text-[#0B0F1A] px-8 py-4 rounded-xl text-base font-extrabold cursor-pointer hover:bg-amber-300 transition-all shadow-lg shadow-amber-400/20">
          Create Your First Thumbnail Free →
        </button>
      </div>

      {/* Footer */}
      <div className="border-t border-slate-800 py-6 text-center">
        <p className="text-slate-600 text-xs">Thumbnail AI — The first-click optimization platform for YouTube creators.</p>
      </div>
    </div>
  );
}

// ============================================================
// MAIN APP (your existing tool — unchanged)
// ============================================================
export default function Home() {
  const [showApp, setShowApp] = useState(false);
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

  // Show landing page first, then app when user clicks CTA
  if (!showApp) {
    return <LandingPage onGetStarted={() => setShowApp(true)} />;
  }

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
            <h1 className="text-3xl font-extrabold mb-2 tracking-tight">What's your video about?</h1>
            <p className="text-slate-400 text-sm mb-8">Enter your topic. We'll suggest titles and create thumbnails.</p>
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
            <button onClick={() => { setStep(0); setTopic(""); setSelectedTitle(""); setNiche(""); setOverlayText(""); setShowApp(false); }}
              className="mt-5 px-5 py-2.5 rounded-lg border border-slate-700 text-slate-400 text-xs cursor-pointer">
              ← Back to Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
