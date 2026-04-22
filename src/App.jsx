import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldCheck, Map, MessageSquare, ClipboardCheck, Globe, 
  ChevronRight, ArrowLeft, Send, CheckCircle, AlertTriangle, 
  Award, ChevronDown 
} from 'lucide-react';

/* --- Data --- */
const TIMELINE_STEPS = [
  {
    title: "Candidate Filing",
    date: "12–18 months before Election Day",
    icon: "📝",
    desc: "Candidates officially declare their intention to run. They file paperwork, meet eligibility requirements, and begin building their campaign teams.",
    why: "This is the starting gun of the entire democratic race."
  },
  {
    title: "Primaries & Caucuses",
    date: "6–12 months before Election Day",
    icon: "🗳️",
    desc: "Voters within each party choose their preferred candidate through state-by-state elections (primaries) or community meetings (caucuses).",
    why: "This narrows the field to one candidate per major party."
  },
  {
    title: "Party Conventions",
    date: "3–4 months before Election Day",
    icon: "🎪",
    desc: "Each party officially nominates their presidential candidate. Running mates are announced. The party platform is formally adopted.",
    why: "The official starting line of the general election campaign."
  },
  {
    title: "General Campaign & Debates",
    date: "2–3 months before Election Day",
    icon: "📢",
    desc: "Candidates travel the country, run advertisements, hold rallies, and participate in nationally televised debates to win undecided voters.",
    why: "This is where the final battle for public opinion is fought."
  },
  {
    title: "Election Day",
    date: "First Tuesday after first Monday in November",
    icon: "🗳️",
    desc: "Citizens cast their votes at polling locations or by mail. Results are reported throughout the night as states are called.",
    why: "The single most powerful day in a democracy — your voice counts."
  },
  {
    title: "Transition & Inauguration",
    date: "November – January 20",
    icon: "🏛️",
    desc: "The winner is certified by the Electoral College and Congress. The new president is inaugurated and begins their term.",
    why: "The peaceful transfer of power — democracy's crowning achievement."
  }
];

const QUIZ_QUESTIONS = [
  {
    q: "Are you 18 years of age or older?",
    yes: "✅ Perfect! Age requirement met.",
    no: "⚠️ In most countries, you must be 18 to vote."
  },
  {
    q: "Are you a citizen of your country?",
    yes: "✅ Citizenship confirmed!",
    no: "⚠️ Citizenship is required for voting in most nations."
  },
  {
    q: "Are you registered to vote?",
    yes: "✅ You're in the system!",
    no: "⚠️ Register ASAP — deadlines can be weeks before election day."
  },
  {
    q: "Do you know your polling location or how to vote by mail?",
    yes: "✅ You're prepared!",
    no: "⚠️ Visit your country's official election website to find out."
  },
  {
    q: "Have you researched the candidates and issues on your ballot?",
    yes: "✅ Informed voter — democracy's MVP!",
    no: "⚠️ Review candidates before Election Day for best results."
  }
];

const COUNTRIES = [
  {
    id: "us", name: "United States", flag: "🇺🇸",
    system: "Presidential Republic", votingMethod: "Electoral College + Popular Vote",
    frequency: "Every 4 years", age: "18", turnout: "~55%",
    facts: ["Two-party dominant", "Tuesday elections", "Electoral vs Popular Vote tension"]
  },
  {
    id: "in", name: "India", flag: "🇮🇳",
    system: "Parliamentary Democracy", votingMethod: "First Past Post",
    frequency: "Every 5 years", age: "18", turnout: "~67%",
    facts: ["World's largest democracy", "Electronic voting machines", "Multi-party system"]
  },
  {
    id: "uk", name: "United Kingdom", flag: "🇬🇧",
    system: "Constitutional Monarchy", votingMethod: "First Past Post",
    frequency: "Every 5 years", age: "18", turnout: "~67%",
    facts: ["Parliament is sovereign", "Prime Minister leads", "No fixed election date (until 2011)"]
  },
  {
    id: "fr", name: "France", flag: "🇫🇷",
    system: "Semi-Presidential Republic", votingMethod: "Two-round system",
    frequency: "Every 5 years", age: "18", turnout: "~74%",
    facts: ["Runoff if no majority", "Strong president + prime minister", "Proportional parliament"]
  },
  {
    id: "de", name: "Germany", flag: "🇩🇪",
    system: "Federal Parliamentary Republic", votingMethod: "Mixed-member proportional",
    frequency: "Every 4 years", age: "18", turnout: "~76%",
    facts: ["5% threshold to enter parliament", "Coalition governments common", "Chancellor leads"]
  },
  {
    id: "au", name: "Australia", flag: "🇦🇺",
    system: "Federal Parliamentary Democracy", votingMethod: "Preferential voting",
    frequency: "Every 3 years", age: "18", turnout: "~90%",
    facts: ["Voting is compulsory", "Ranked-choice ballots", "Highest turnout globally"]
  }
];

/* --- Main Component --- */
export default function App() {
  const [page, setPage] = useState("home");
  const [progress, setProgress] = useState({ 
    timeline: false, chat: false, quiz: false, comparison: false 
  });

  // Load progress on mount
  useEffect(() => {
    const saved = localStorage.getItem("electionAppProgress");
    if (saved) {
      setProgress(JSON.parse(saved));
    }
  }, []);

  // Save progress on change
  useEffect(() => {
    localStorage.setItem("electionAppProgress", JSON.stringify(progress));
  }, [progress]);

  const updateProgress = (key) => {
    setProgress(prev => ({ ...prev, [key]: true }));
  };

  const allCompleted = progress.timeline && progress.chat && progress.quiz && progress.comparison;

  return (
    <>
      <div className="bg-mesh"></div>
      <Particles />
      
      <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        
        {page === "home" && (
          <Home 
            progress={progress} 
            allCompleted={allCompleted} 
            setPage={setPage} 
          />
        )}
        
        {page === "timeline" && (
          <Timeline 
            setPage={setPage} 
            onComplete={() => updateProgress('timeline')} 
          />
        )}
        
        {page === "chat" && (
          <ChatTutor 
            setPage={setPage} 
            onComplete={() => updateProgress('chat')} 
          />
        )}
        
        {page === "quiz" && (
          <Quiz 
            setPage={setPage} 
            onComplete={() => updateProgress('quiz')} 
          />
        )}
        
        {page === "comparison" && (
          <CountryComparison 
            setPage={setPage} 
            onComplete={() => updateProgress('comparison')} 
          />
        )}

      </div>
    </>
  );
}

/* --- Particles --- */
function Particles() {
  return (
    <div className="particles-container">
      {[...Array(10)].map((_, i) => (
        <div key={i} className="particle" style={{
          left: `${Math.random() * 100}vw`,
          animationDuration: `${Math.random() * 10 + 10}s`,
          animationDelay: `${Math.random() * 5}s`
        }}></div>
      ))}
    </div>
  );
}

/* --- Common header --- */
function PageHeader({ title, setPage }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem', gap: '1.5rem' }}>
      <button 
        onClick={() => setPage("home")}
        style={{ color: 'var(--color-text-dim)', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'color 0.2s' }}
        onMouseOver={e => e.currentTarget.style.color = 'var(--color-white)'}
        onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-dim)'}
      >
        <ArrowLeft size={20} /> Back
      </button>
      <h2 style={{ fontSize: '2rem', borderBottom: '2px solid var(--color-gold)', paddingBottom: '0.5rem' }}>
        {title}
      </h2>
    </div>
  );
}

/* --- Screen 1: Home --- */
function Home({ progress, allCompleted, setPage }) {
  return (
    <div className="page-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ marginBottom: '1rem' }}>Understand Your Democracy</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--color-text-dim)', maxWidth: '600px', margin: '0 auto 2rem' }}>
          An interactive guide to how elections work
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Badge type="timeline" done={progress.timeline} icon={<Map size={20}/>} />
          <Badge type="chat" done={progress.chat} icon={<MessageSquare size={20}/>} />
          <Badge type="quiz" done={progress.quiz} icon={<ClipboardCheck size={20}/>} />
          <Badge type="comparison" done={progress.comparison} icon={<Globe size={20}/>} />
        </div>

        {allCompleted && (
          <div style={{ marginTop: '2rem', display: 'inline-flex', alignItems: 'center', gap: '0.75rem', 
                        background: 'rgba(245, 197, 24, 0.1)', border: '1px solid var(--color-gold)', 
                        padding: '0.75rem 1.5rem', borderRadius: '30px', color: 'var(--color-gold)', animation: 'pageFadeIn 0.5s ease-out' }}>
            <Award size={24} /> 
            <span style={{ fontWeight: 'bold' }}>Election Expert</span>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', maxWidth: '1000px', margin: '0 auto' }}>
        <ModuleCard 
          icon="🗺️" 
          title="Visual Timeline Explorer" 
          desc="Follow the election journey step by step" 
          done={progress.timeline}
          onClick={() => setPage("timeline")} 
        />
        <ModuleCard 
          icon="💬" 
          title="AI Chat Tutor" 
          desc="Ask anything about elections, get instant answers" 
          done={progress.chat}
          onClick={() => setPage("chat")} 
        />
        <ModuleCard 
          icon="📋" 
          title="Voter Readiness Quiz" 
          desc="Check if you're ready to participate" 
          done={progress.quiz}
          onClick={() => setPage("quiz")} 
        />
        <ModuleCard 
          icon="🌍" 
          title="Country Comparison" 
          desc="See how democracies differ worldwide" 
          done={progress.comparison}
          onClick={() => setPage("comparison")} 
        />
      </div>
    </div>
  );
}

function Badge({ done, icon }) {
  return (
    <div style={{ 
      width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: done ? 'var(--color-gold)' : 'rgba(255,255,255,0.1)',
      color: done ? 'var(--color-navy)' : 'rgba(255,255,255,0.3)',
      transition: 'all 0.3s'
    }}>
      {icon}
    </div>
  );
}

function ModuleCard({ icon, title, desc, done, onClick }) {
  return (
    <div className="glass-card interactive" onClick={onClick} style={{ position: 'relative', overflow: 'hidden' }}>
      {done && (
        <div style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'var(--color-gold)' }}>
          <ShieldCheck size={24} />
        </div>
      )}
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{icon}</div>
      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{title}</h3>
      <p style={{ color: 'var(--color-text-dim)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>{desc}</p>
      <div style={{ color: 'var(--color-blue)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500, fontSize: '0.9rem' }}>
        Start Module <ChevronRight size={16} />
      </div>
    </div>
  );
}

/* --- Screen 2: Timeline --- */
function Timeline({ setPage, onComplete }) {
  const [explored, setExplored] = useState(new Set());

  const toggle = (index) => {
    const newExplored = new Set(explored);
    newExplored.add(index);
    setExplored(newExplored);
    
    if (newExplored.size === TIMELINE_STEPS.length) {
      onComplete();
    }
  };

  return (
    <div className="page-enter">
      <PageHeader title="The Election Journey" setPage={setPage} />
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div style={{ color: 'var(--color-gold)' }} className="accent-text">
          Step {explored.size} of {TIMELINE_STEPS.length} explored
        </div>
      </div>

      <div style={{ position: 'relative', paddingLeft: '24px' }}>
        <div className="timeline-line"></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {TIMELINE_STEPS.map((step, index) => {
            const isExplored = explored.has(index);
            return (
              <div 
                key={index}
                className="glass-card interactive w-full md:w-[45%]"
                style={{ 
                  cursor: 'pointer',
                  borderColor: isExplored ? 'var(--color-gold)' : 'rgba(255,255,255,0.08)',
                  marginLeft: window.innerWidth >= 768 ? (index % 2 === 0 ? '0' : '55%') : '0',
                  marginRight: window.innerWidth >= 768 ? (index % 2 === 0 ? '55%' : '0') : '0',
                  position: 'relative',
                  zIndex: 1
                }}
                onClick={() => toggle(index)}
              >
                {/* Dot */}
                <div style={{ 
                  position: 'absolute', 
                  top: '24px', 
                  [window.innerWidth >= 768 ? (index % 2 === 0 ? 'right' : 'left') : 'left']: window.innerWidth >= 768 ? '-32px' : '-30px', 
                  width: '12px', height: '12px', borderRadius: '50%', 
                  background: isExplored ? 'var(--color-gold)' : 'var(--color-navy-light)',
                  border: `2px solid ${isExplored ? 'var(--color-gold)' : 'rgba(255,255,255,0.3)'}`,
                  boxShadow: isExplored ? '0 0 10px var(--color-gold-glow)' : 'none'
                }}></div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '1.5rem' }}>{step.icon}</span>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{step.title}</h3>
                    <div className="accent-text" style={{ fontSize: '0.8rem', color: 'var(--color-blue)' }}>{step.date}</div>
                  </div>
                  <ChevronDown size={20} style={{ transform: isExplored ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }} />
                </div>
                
                <div style={{ 
                  maxHeight: isExplored ? '500px' : '0', 
                  overflow: 'hidden', 
                  transition: 'max-height 0.4s ease-out',
                  opacity: isExplored ? 1 : 0
                }}>
                  <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '1rem' }}>
                    <p style={{ color: 'var(--color-text-dim)', marginBottom: '1rem', lineHeight: 1.6 }}>
                      {step.desc}
                    </p>
                    <div style={{ background: 'rgba(245, 197, 24, 0.05)', padding: '0.75rem', borderRadius: '8px', borderLeft: '2px solid var(--color-gold)' }}>
                      <strong style={{ display: 'block', color: 'var(--color-gold)', marginBottom: '0.25rem', fontSize: '0.9rem' }}>Why it matters:</strong>
                      <span style={{ fontSize: '0.9rem' }}>{step.why}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {explored.size === TIMELINE_STEPS.length && (
         <div style={{ textAlign: 'center', marginTop: '3rem', animation: 'pageFadeIn 0.5s' }}>
            <button className="btn-primary" onClick={() => setPage("home")} style={{ margin: '0 auto' }}>
               Module Complete
            </button>
         </div>
      )}
    </div>
  );
}

/* --- Screen 3: Chat Tutor --- */
function ChatTutor({ setPage, onComplete }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm Civix, your election AI tutor. What would you like to know about elections or voting?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  const starters = [
    "What is the Electoral College?",
    "How does ranked-choice voting work?",
    "What is gerrymandering?",
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
    // Check completion condition
    if (messages.filter(m => m.role === 'user').length >= 3) {
      onComplete();
    }
  }, [messages, onComplete]);

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    
    const userMsg = { role: 'user', content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      // Simulate API call to Claude (since we don't have a real key here)
      // fetch("https://api.anthropic.com/v1/messages", ...)
      await new Promise(r => setTimeout(r, 1500));
      
      const response = generateMockResponse(text);
      setMessages([...newMessages, { role: 'assistant', content: response }]);
    } catch (e) {
      setMessages([...newMessages, { role: 'assistant', content: "I'm sorry, I'm having trouble connecting right now." }]);
    } finally {
      setLoading(false);
    }
  };

  const generateMockResponse = (q) => {
    const qLower = q.toLowerCase();
    if (qLower.includes("electoral college")) return "The Electoral College is a system used in the US where voters technically vote for a slate of electors, not directly for the president. Each state gets electors based on its population/Congressional representation. A candidate needs 270 electoral votes to win. It's like a series of 50 separate state races rather than one national popular vote! Voting is the best way to shape this system.";
    if (qLower.includes("ranked")) return "In ranked-choice voting, instead of picking just one candidate, you rank them 1st, 2nd, 3rd, and so on. If no one gets a majority of 1st-place votes, the lowest vote-getter is eliminated, and their votes go to their voters' 2nd choices. This repeats until someone wins a majority! It encourages voting for your true favorite without fearing 'wasted' votes.";
    if (qLower.includes("gerry")) return "Gerrymandering is when politicians draw voting district boundaries to unfairly favor their own party. Imagine drawing a bizarrely shaped district that crams all opponent voters into one area so they only win one seat, while spreading your own voters out to win many seats by small margins. Participating in local elections is key to fighting this!";
    return "That's a great question about democracy! Elections can be complex, involving rules about financing, districting, and voting methods. The most important thing to remember is that local elections often impact your daily life more than national ones. Keep asking questions and definitely make a plan to vote!";
  };

  return (
    <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 4rem)' }}>
      <PageHeader title="🤖 Election AI Tutor" setPage={setPage} />
      
      <div className="glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: 0 }}>
        
        {/* Chat Area */}
        <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {messages.map((msg, idx) => (
            <div key={idx} style={{ 
              alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '80%',
              animation: 'pageFadeIn 0.3s ease-out'
            }}>
              {msg.role === 'assistant' && <div style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>🤖 Civix</div>}
              <div style={{
                padding: '1rem', borderRadius: '12px',
                background: msg.role === 'user' ? 'linear-gradient(135deg, var(--color-gold), #d4a912)' : 'rgba(255,255,255,0.05)',
                color: msg.role === 'user' ? 'var(--color-navy)' : 'var(--color-white)',
                border: msg.role === 'assistant' ? '1px solid rgba(255,255,255,0.1)' : 'none',
                lineHeight: 1.5
              }}>
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ display: 'flex', gap: '4px' }}>
                <span className="dot" style={{ width: '8px', height: '8px', background: 'var(--color-gold)', borderRadius: '50%', animation: 'float 1s infinite' }}></span>
                <span className="dot" style={{ width: '8px', height: '8px', background: 'var(--color-gold)', borderRadius: '50%', animation: 'float 1s infinite 0.2s' }}></span>
                <span className="dot" style={{ width: '8px', height: '8px', background: 'var(--color-gold)', borderRadius: '50%', animation: 'float 1s infinite 0.4s' }}></span>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div style={{ padding: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', background: 'var(--color-navy)' }}>
          <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '1rem' }}>
            {starters.map((s, i) => (
              <button key={i} onClick={() => sendMessage(s)} style={{
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.2)',
                color: 'var(--color-white)', padding: '0.5rem 1rem', borderRadius: '20px', whiteSpace: 'nowrap', fontSize: '0.85rem'
              }} onMouseOver={e => e.currentTarget.style.borderColor = 'var(--color-gold)'}
                 onMouseOut={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}>
                {s}
              </button>
            ))}
          </div>
          <form style={{ display: 'flex', gap: '1rem' }} onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}>
            <input 
              type="text" 
              value={input} 
              onChange={e => setInput(e.target.value)}
              placeholder="Ask me anything..." 
              style={{
                flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.2)',
                color: 'white', padding: '1rem', borderRadius: '8px', outline: 'none', fontFamily: 'var(--font-body)'
              }}
              onFocus={e => e.currentTarget.style.borderColor = 'var(--color-gold)'}
              onBlur={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
            />
            <button type="submit" disabled={!input.trim() || loading} className="btn-primary" style={{ opacity: (!Math.trim && !input.trim()) ? 0.5 : 1 }}>
              <Send size={18} />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}

/* --- Screen 4: Quiz --- */
function Quiz({ setPage, onComplete }) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (answer) => {
    const isYes = answer === 'yes';
    if (isYes) setScore(s => s + 1);
    
    setFeedback(isYes ? QUIZ_QUESTIONS[current].yes : QUIZ_QUESTIONS[current].no);
    
    setTimeout(() => {
      setFeedback(null);
      if (current < QUIZ_QUESTIONS.length - 1) {
        setCurrent(c => c + 1);
      } else {
        setShowResults(true);
        onComplete();
      }
    }, 1500);
  };

  const currentQ = QUIZ_QUESTIONS[current];

  // Confetti generator
  const renderConfetti = () => {
    return Array.from({ length: 50 }).map((_, i) => (
      <div key={i} className="confetti" style={{
        left: `${Math.random() * 100}%`,
        backgroundColor: ['#f5c518', '#4facfe', '#fff'][Math.floor(Math.random() * 3)],
        animation: `dropConfetti ${Math.random() * 2 + 1}s ease-in forwards`,
        animationDelay: `${Math.random()}s`
      }}></div>
    ));
  };

  if (showResults) {
    return (
      <div className="page-enter" style={{ textAlign: 'center', marginTop: '4rem' }}>
        <PageHeader title="Quiz Results" setPage={setPage} />
        {score === 5 && renderConfetti()}
        
        <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto', border: '1px solid var(--color-gold)' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
            {score === 5 ? '🏆' : (score >= 3 ? '📋' : '📚')}
          </div>
          <h2 style={{ marginBottom: '1rem' }}>
            {score === 5 ? "You're Fully Election Ready!" : 
             (score >= 3 ? "Almost Ready — a few things to check" : "Let's Get You Prepared!")}
          </h2>
          <div className="accent-text" style={{ fontSize: '1.5rem', color: 'var(--color-gold)', marginBottom: '2rem' }}>
            Score: {score} / 5
          </div>
          
          <div style={{ textAlign: 'left', background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '8px' }}>
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle size={20} color="var(--color-gold)"/> Next Steps
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--color-text-dim)' }}>
              <li>1. Verify your voter registration status online.</li>
              <li>2. Find your exact polling location and operating hours.</li>
              <li>3. Read up on local ballot measures, not just top-ticket races.</li>
            </ul>
          </div>
          
          <button className="btn-primary" onClick={() => setPage("home")} style={{ marginTop: '2rem', width: '100%' }}>
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <PageHeader title="Voter Readiness Quiz" setPage={setPage} />
      
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Progress Bar */}
        <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', marginBottom: '3rem', overflow: 'hidden' }}>
          <div style={{ 
            height: '100%', 
            background: 'var(--color-gold)', 
            width: `${((current) / QUIZ_QUESTIONS.length) * 100}%`,
            transition: 'width 0.4s ease-out'
          }}></div>
        </div>

        <div className="glass-card" style={{ minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {feedback ? (
            <div style={{ textAlign: 'center', fontSize: '1.5rem', animation: 'pageFadeIn 0.3s', padding: '2rem' }}>
              {feedback}
            </div>
          ) : (
            <div style={{ animation: 'pageFadeIn 0.3s' }}>
              <h2 style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '3rem' }}>{currentQ.q}</h2>
              <div style={{ display: 'flex', gap: '1rem', flexDirection: window.innerWidth > 600 ? 'row' : 'column' }}>
                <button 
                  onClick={() => handleAnswer('yes')}
                  style={{ flex: 1, padding: '1.5rem', fontSize: '1.2rem', borderRadius: '8px', 
                           background: 'rgba(79, 172, 254, 0.1)', border: '1px solid var(--color-blue)', color: 'white',
                           transition: 'all 0.2s', cursor: 'pointer' }}
                  onMouseOver={e => e.currentTarget.style.background = 'rgba(79, 172, 254, 0.3)'}
                  onMouseOut={e => e.currentTarget.style.background = 'rgba(79, 172, 254, 0.1)'}
                >
                  Yes
                </button>
                <button 
                  onClick={() => handleAnswer('no')}
                  style={{ flex: 1, padding: '1.5rem', fontSize: '1.2rem', borderRadius: '8px', 
                           background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255,255,255,0.2)', color: 'white',
                           transition: 'all 0.2s', cursor: 'pointer' }}
                  onMouseOver={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
                  onMouseOut={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'}
                >
                  No / Not Sure
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* --- Screen 5: Comparison --- */
function CountryComparison({ setPage, onComplete }) {
  const [selected1, setSelected1] = useState(COUNTRIES[0].id);
  const [selected2, setSelected2] = useState("");
  const [compareMode, setCompareMode] = useState(false);
  const [viewed, setViewed] = useState(new Set([COUNTRIES[0].id]));

  useEffect(() => {
    if (viewed.size >= 2) onComplete();
  }, [viewed, onComplete]);

  const handleSelect = (id, slot) => {
    if (slot === 1) setSelected1(id);
    else setSelected2(id);
    
    setViewed(prev => new Set(prev).add(id));
  };

  const getCountry = (id) => COUNTRIES.find(c => c.id === id);
  const c1 = getCountry(selected1);
  const c2 = compareMode && selected2 ? getCountry(selected2) : null;

  return (
    <div className="page-enter">
      <PageHeader title="Democracy Worldwide" setPage={setPage} />

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
        <button 
          onClick={() => { setCompareMode(!compareMode); if(!compareMode && !selected2) handleSelect(COUNTRIES[1].id, 2); }}
          className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          {compareMode ? 'View Single Country' : 'Compare Two Countries'}
        </button>
      </div>

      <div style={{ display: 'flex', gap: '2rem', flexDirection: window.innerWidth > 900 ? 'row' : 'column' }}>
        {/* Panel 1 */}
        <div style={{ flex: 1 }}>
          <select 
            value={selected1} 
            onChange={(e) => handleSelect(e.target.value, 1)}
            style={{ width: '100%', padding: '1rem', marginBottom: '1.5rem', background: 'var(--color-navy-light)', color: 'white', 
                     border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', fontSize: '1.1rem', outline: 'none' }}
          >
            {COUNTRIES.map(c => <option key={c.id} value={c.id}>{c.flag} {c.name}</option>)}
          </select>
          <CountryPanel country={c1} />
        </div>

        {/* Panel 2 */}
        {compareMode && (
          <div style={{ flex: 1 }}>
            <select 
              value={selected2} 
              onChange={(e) => handleSelect(e.target.value, 2)}
              style={{ width: '100%', padding: '1rem', marginBottom: '1.5rem', background: 'var(--color-navy-light)', color: 'white', 
                       border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', fontSize: '1.1rem', outline: 'none' }}
            >
              <option value="" disabled>Select a country</option>
              {COUNTRIES.map(c => <option key={c.id} value={c.id}>{c.flag} {c.name}</option>)}
            </select>
            {c2 ? <CountryPanel country={c2} /> : (
              <div className="glass-card" style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-dim)' }}>
                Select a country to compare
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function CountryPanel({ country }) {
  if (!country) return null;
  return (
    <div className="glass-card" style={{ animation: 'pageFadeIn 0.3s' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1.5rem' }}>
        <div style={{ fontSize: '4rem', lineHeight: 1 }}>{country.flag}</div>
        <h2 style={{ fontSize: '2rem' }}>{country.name}</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
        <InfoItem label="System Type" value={country.system} />
        <InfoItem label="Voting Method" value={country.votingMethod} />
        <InfoItem label="Frequency" value={country.frequency} />
        <InfoItem label="Age Req" value={country.age} />
        <InfoItem label="Turnout" value={country.turnout} highlight />
      </div>

      <div>
        <div style={{ color: 'var(--color-text-dim)', fontSize: '0.85rem', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Unique Facts</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          {country.facts.map((fact, i) => (
            <span key={i} style={{ 
              background: 'rgba(245, 197, 24, 0.1)', border: '1px solid rgba(245, 197, 24, 0.3)', 
              color: 'var(--color-white)', padding: '0.4rem 0.8rem', borderRadius: '4px', fontSize: '0.85rem' 
            }}>
              {fact}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function InfoItem({ label, value, highlight }) {
  return (
    <div>
      <div style={{ color: 'var(--color-text-dim)', fontSize: '0.85rem', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{label}</div>
      <div style={{ color: highlight ? 'var(--color-gold)' : 'var(--color-white)', fontWeight: 500, fontSize: '1.1rem' }}>{value}</div>
    </div>
  );
}
