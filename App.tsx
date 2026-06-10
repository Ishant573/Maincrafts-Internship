import { useEffect, useRef, useState, useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faRocket, 
  faMobileScreenButton, 
  faServer, 
  faShieldHalved,
  faArrowRight,
  faCheck,
  faArrowUp,
  faWandMagicSparkles,
  faBolt,
  faLayerGroup,
  faComments,
  faCode,
  faPalette,
  faGlobe,
  faPaperPlane,
  faXmark,
  faMinus,
  faFaceSmile,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import { 
  faGithub, 
  faXTwitter, 
  faLinkedinIn, 
  faDribbble 
} from "@fortawesome/free-brands-svg-icons";
// @ts-expect-error - aos has no types
import AOS from "aos";
import "aos/dist/aos.css";
import { motion, AnimatePresence } from "framer-motion";

// Types
type ServiceItem = {
  id: string;
  title: string;
  desc: string;
  icon: any;
  bullets: string[];
};

// Preloader
function Preloader({ ready }: { ready: boolean }) {
  return (
    <div
      aria-hidden={ready}
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-700 ${
        ready ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ background: "#0b101c" }}
    >
      <div className="text-center">
        <div className="mx-auto mb-5 w-14 h-14 rounded-[18px] flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg,#5b5bf7 0%, #736bff 55%, #14c8a6 120%)",
            boxShadow: "0 12px 40px rgba(91,91,247,.38)"
          }}
        >
          <span className="text-white font-[700] text-[19px] tracking-tight" style={{ fontFamily: "Inter, sans-serif" }}>MC</span>
        </div>
        <div className="text-[13px] text-zinc-400 tracking-wider font-medium">MAINCRAFTS</div>
        <div className="mt-5 w-44 h-[3px] rounded-full bg-white/10 mx-auto overflow-hidden">
          <div className="h-full w-1/2 rounded-full"
            style={{
              background: "linear-gradient(90deg, transparent, #c8caff, transparent)",
              backgroundSize: "200% 100%",
              animation: "shimmer 1.1s linear infinite"
            }}
          />
        </div>
      </div>
    </div>
  );
}

// Theme toggle hook
function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const stored = localStorage.getItem("mc-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = stored ? stored === "dark" : prefersDark;
    setDark(isDark);
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("mc-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("mc-theme", "light");
    }
  }, [dark]);
  return { dark, setDark };
}

// CountUp component
function CountUp({ end, suffix = "", duration = 1600, startVisible = false }: { end: number; suffix?: string; duration?: number; startVisible?: boolean }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(startVisible);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!started) {
      const ob = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { setStarted(true); ob.disconnect(); }
      }, { threshold: 0.3 });
      if (ref.current) ob.observe(ref.current);
      return () => ob.disconnect();
    }
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(end * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    const r = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(r);
  }, [started, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// Header
function Header({ dark, setDark }: { dark: boolean; setDark: (v: boolean) => void }) {
  const [open, setOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on resize
  useEffect(() => {
    const onResize = () => { if(window.innerWidth >= 1024) setOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const services = [
    { label: "Web Development", href: "#services", blurb: "Fast, scalable apps" },
    { label: "Mobile App Development", href: "#services", blurb: "iOS & Android native feel" },
    { label: "UI/UX Design", href: "#services", blurb: "Human-centered interfaces" },
    { label: "Digital Solutions", href: "#services", blurb: "Cloud, APIs & automation" },
  ];

  return (
    <header className={`sticky top-0 z-40 transition-all ${scrolled ? "py-2.5" : "py-[18px]"}`}>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className={`flex items-center justify-between rounded-[20px] px-4 lg:px-6 transition-all duration-300 ${scrolled ? "glass shadow-[0_12px_42px_rgba(17,24,55,0.10)] py-3.5" : "py-2"}`}>
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-[13px] flex items-center justify-center text-white font-extrabold text-[15px] tracking-tight"
              style={{
                background: "linear-gradient(135deg,#5b5bf7 0%, #6d63ff 40%, #29d7b7 120%)",
                boxShadow: "0 8px 24px rgba(91,91,247,.32)"
              }}
            >MC</div>
            <span className="text-[19px] font-[750] tracking-[-0.012em] text-[#141d38] dark:text-zinc-100">MainCrafts</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-9" aria-label="Primary">
            <a href="#home" className="text-[14.5px] font-[560] text-[#3b425e] hover:text-[#191f36] dark:text-zinc-300 dark:hover:text-white transition-colors">Home</a>
            <a href="#features" className="text-[14.5px] font-[560] text-[#3b425e] hover:text-[#191f36] dark:text-zinc-300 dark:hover:text-white transition-colors">Features</a>

            {/* Services dropdown */}
            <div className="relative"
              onMouseEnter={() => setServiceOpen(true)}
              onMouseLeave={() => setServiceOpen(false)}
            >
              <button
                className="text-[14.5px] font-[560] text-[#3b425e] hover:text-[#191f36] dark:text-zinc-300 dark:hover:text-white transition-colors flex items-center gap-1.5"
                aria-expanded={serviceOpen}
                aria-haspopup="true"
                onClick={() => setServiceOpen(v => !v)}
              >
                Services
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <div className={`absolute left-1/2 -translate-x-1/2 top-[calc(100%+16px)] w-[500px] transition-all duration-200 ${serviceOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-2 pointer-events-none"}`}>
                <div className="glass-soft rounded-[20px] shadow-[0_24px_60px_rgba(18,24,50,0.16)] p-3">
                  <div className="grid grid-cols-2 gap-2.5">
                    {services.map(s => (
                      <a key={s.label} href={s.href} className="rounded-[14px] px-4 py-3.5 hover:bg-black/[.035] dark:hover:bg-white/[.045] transition-colors">
                        <div className="text-[14px] font-[650] text-[#19213b] dark:text-zinc-100">{s.label}</div>
                        <div className="text-[12.7px] text-[#667096] dark:text-zinc-400 mt-1">{s.blurb}</div>
                      </a>
                    ))}
                  </div>
                  <div className="mt-2 px-3 pb-2 pt-3 border-t border-[#e6e7ef] dark:border-white/10 flex items-center justify-between text-[12.7px] text-[#70789a] dark:text-zinc-400">
                    <span>Need something custom?</span>
                    <a className="font-[640] text-[#4a4af4] dark:text-[#a3a6ff] hover:underline" href="#contact">Talk to us →</a>
                  </div>
                </div>
              </div>
            </div>

            <a href="#showcase" className="text-[14.5px] font-[560] text-[#3b425e] hover:text-[#191f36] dark:text-zinc-300 dark:hover:text-white transition-colors">Work</a>
            <a href="#contact" className="text-[14.5px] font-[560] text-[#3b425e] hover:text-[#191f36] dark:text-zinc-300 dark:hover:text-white transition-colors">Contact</a>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setDark(!dark)}
              aria-label="Toggle theme"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#46516f] dark:text-zinc-300 hover:bg-black/[.045] dark:hover:bg-white/[.07] transition"
            >
              {dark ? (
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
                </svg>
              ) : (
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              )}
            </button>
            <a href="#contact" className="hidden sm:inline-flex items-center rounded-full px-4 py-[10px] text-[13.8px] font-[680] text-[#212746] dark:text-white bg-white dark:bg-white/[.08] ring-1 ring-[#dde0ea] dark:ring-white/12 hover:ring-[#c8cde0] transition shadow-sm">
              Start Project
            </a>
            <button
              className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#1d2439] dark:text-zinc-200 hover:bg-black/[.05] dark:hover:bg-white/[.07]"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {open ? <path d="M18 6 6 18M6 6l12 12"/> : <><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></>}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-[560px] opacity-100 mt-2" : "max-h-0 opacity-0"}`}>
          <div className="glass rounded-[18px] px-4 py-4 shadow-[0_14px_42px_rgba(18,24,50,.11)]">
            <nav className="grid gap-1 text-[15px] font-[580] text-[#2a314d] dark:text-zinc-200">
              <a onClick={()=>setOpen(false)} href="#home" className="py-2.5 px-2 rounded-lg hover:bg-black/[.035] dark:hover:bg-white/[.04]">Home</a>
              <a onClick={()=>setOpen(false)} href="#features" className="py-2.5 px-2 rounded-lg hover:bg-black/[.035] dark:hover:bg-white/[.04]">Features</a>
              <details className="group">
                <summary className="py-2.5 px-2 rounded-lg hover:bg-black/[.035] dark:hover:bg-white/[.04] list-none flex items-center justify-between cursor-pointer">
                  Services
                  <svg className="group-open:rotate-180 transition" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
                </summary>
                <div className="pl-2 pb-1 text-[13.8px] font-[500] text-[#5c6482] dark:text-zinc-400 grid">
                  <a href="#services" onClick={()=>setOpen(false)} className="py-2 px-2 rounded-md hover:bg-black/[.035] dark:hover:bg-white/[.04]">Web Development</a>
                  <a href="#services" onClick={()=>setOpen(false)} className="py-2 px-2 rounded-md hover:bg-black/[.035] dark:hover:bg-white/[.04]">Mobile App Development</a>
                  <a href="#services" onClick={()=>setOpen(false)} className="py-2 px-2 rounded-md hover:bg-black/[.035] dark:hover:bg-white/[.04]">UI/UX Design</a>
                  <a href="#services" onClick={()=>setOpen(false)} className="py-2 px-2 rounded-md hover:bg-black/[.035] dark:hover:bg-white/[.04]">Digital Solutions</a>
                </div>
              </details>
              <a onClick={()=>setOpen(false)} href="#showcase" className="py-2.5 px-2 rounded-lg hover:bg-black/[.035] dark:hover:bg-white/[.04]">Work</a>
              <a onClick={()=>setOpen(false)} href="#contact" className="py-2.5 px-2 rounded-lg hover:bg-black/[.035] dark:hover:bg-white/[.04]">Contact</a>
            </nav>
            <a href="#contact" onClick={()=>setOpen(false)} className="mt-3 w-full inline-flex justify-center items-center rounded-full px-4 py-3 text-[14.3px] font-[700] text-white"
               style={{ background: "linear-gradient(135deg, #5b5bf7, #6c67ff 60%, #28d1b6 135%)" }}
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

// --- LIVE CHAT WIDGET ---
type ChatMsg = { id: string; role: "user" | "agent"; text: string; time: string };

function LiveChatWidget({ openChatSignal }: { openChatSignal?: number }) {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const initialMsgs: ChatMsg[] = useMemo(() => [
    {
      id: "m-welcome",
      role: "agent",
      text: "Hey there! 👋 I'm Ava from MainCrafts.\nHow can I help with your project today?",
      time: "now"
    }
  ], []);

  const [messages, setMessages] = useState<ChatMsg[]>(() => {
    try {
      const raw = localStorage.getItem("mc-chat-v2");
      if (raw) return JSON.parse(raw);
    } catch {}
    return initialMsgs;
  });

  useEffect(() => {
    localStorage.setItem("mc-chat-v2", JSON.stringify(messages.slice(-50)));
  }, [messages]);

  useEffect(() => {
    if (openChatSignal) setOpen(true);
  }, [openChatSignal]);

  // auto scroll
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  // unread ping when closed
  useEffect(() => {
    if (!open && messages.length > initialMsgs.length) setUnread(true);
  }, [messages, open, initialMsgs.length]);

  useEffect(() => {
    if (open) setUnread(false);
  }, [open]);

  const replyFor = (text: string) => {
    const t = text.toLowerCase();
    if (/(price|cost|pricing|budget|quote)/.test(t)) {
      return "Our build sprints start at $4,900 for MVPs. Web apps typically $12k–45k, mobile $18k–60k depending on scope.\n\nWant a fixed quote? I can send you our 2-min project brief — or we can hop on a 15-min call this week.";
    }
    if (/(web|website|next|react)/.test(t)) {
      return "Yep! We build production Next.js / React apps with great Core Web Vitals — usually 95+ Lighthouse.\nTimeline is typically 2–6 weeks per sprint. We include design system + SEO out of the box.";
    }
    if (/(mobile|app|ios|android|react native|flutter)/.test(t)) {
      return "Mobile is our jam. React Native / Flutter, App Store ready, with auth, push, and payments wired up. Average ship time is 6–9 weeks for v1.";
    }
    if (/(ui|ux|design|figma)/.test(t)) {
      return "Our design process: user flows → clickable prototype (3–5 days) → polished Figma system. We test with real users before we code.";
    }
    if (/(timeline|how long|speed|fast)/.test(t)) {
      return "Kickoff in ~10 days. We ship in 14-day sprints with a live preview URL from day 2. Most MVPs land in 4–6 weeks.";
    }
    if (/(call|book|meeting|talk|contact)/.test(t)) {
      return "Happy to! Grab a slot here: calendly.com/maincrafts/intro — or drop your email and I'll send 3 times that work for our team in your timezone.";
    }
    if (/(portfolio|work|case|example)/.test(t)) {
      return "Check out LumaBank (+41% activation), Orbit Fleet (1.2M MAU), and Atlas Health (A11y AA+) — all in the 'Work' section just above.\nWant a relevant case study PDF? Tell me your industry!";
    }
    if (/(hello|hi|hey|yo)/.test(t) && text.length < 18) {
      return "Hey! 👋 What are you building? I can route you to pricing, timeline, or a real human in ~2 min.";
    }
    return "Thanks for that! We can definitely help. A couple quick questions so I can get you an accurate estimate:\n1. What are you building?\n2. Rough timeline?\n3. Budget range?\n\nOr email us at hello@maincrafts.studio — we reply in <12 hours.";
  };

  const send = (text?: string) => {
    const body = (text ?? input).trim();
    if (!body) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMsg = { id: Math.random().toString(36).slice(2), role: "user", text: body, time: now };
    setMessages(m => [...m, userMsg]);
    setInput("");
    setTyping(true);
    const response = replyFor(body);
    setTimeout(() => {
      const agentMsg: ChatMsg = {
        id: Math.random().toString(36).slice(2),
        role: "agent",
        text: response,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setTyping(false);
      setMessages(m => [...m, agentMsg]);
    }, 820 + Math.random() * 600);
  };

  const quickReplies = [
    "Pricing info",
    "Web dev timeline?",
    "Portfolio",
    "Book a call"
  ];

  return (
    <>
      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed z-[70] left-4 right-4 sm:left-5 sm:right-auto bottom-[88px] sm:bottom-[90px]"
            style={{ width: "min(380px, calc(100vw - 32px))" }}
            aria-label="MainCrafts live chat"
            role="dialog"
            aria-modal="false"
          >
            <div className="rounded-[24px] overflow-hidden bg-white dark:bg-[#141c33] ring-1 ring-[#d9dce8] dark:ring-white/[.12] shadow-[0_32px_80px_rgba(18,27,54,.22)]">
              {/* Header */}
              <div className="px-4 py-[14px] text-white flex items-center justify-between"
                style={{ background: "linear-gradient(135deg,#5456f5 0%, #6d65ff 52%, #20c7aa 145%)" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-[760] text-[13px]">MC</div>
                  <div>
                    <div className="font-[720] text-[14.5px] leading-tight">MainCrafts Support</div>
                    <div className="text-[11.9px] text-white/90 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,.8)]" />
                      Ava • Typically replies in ~2 min
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => setMinimized(!minimized)} aria-label="Minimize chat" className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition">
                    <FontAwesomeIcon icon={faMinus} className="text-[11px]" />
                  </button>
                  <button onClick={() => setOpen(false)} aria-label="Close chat" className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition">
                    <FontAwesomeIcon icon={faXmark} />
                  </button>
                </div>
              </div>

              {!minimized && (
                <>
                  {/* Message list */}
                  <div
                    ref={listRef}
                    className="h-[390px] sm:h-[420px] overflow-y-auto px-3.5 py-4 bg-[#f6f7fb] dark:bg-[#10172c]"
                    style={{ scrollbarGutter: 'stable' }}
                  >
                    <div className="space-y-3">
                      {messages.map(m => (
                        <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                          <div className={`max-w-[83%] rounded-[16px] px-3.5 py-[10px] text-[13.9px] leading-relaxed shadow-sm ${
                            m.role === "user"
                              ? "bg-[#5456f5] text-white rounded-br-[6px]"
                              : "bg-white dark:bg-[#1b2440] text-[#28304a] dark:text-zinc-200 ring-1 ring-[#e3e6f0] dark:ring-white/[.09] rounded-bl-[6px]"
                          }`}>
                            <div className="whitespace-pre-line">{m.text}</div>
                            <div className={`text-[11px] mt-1 ${m.role === "user" ? "text-white/80" : "text-[#7d8397] dark:text-zinc-400"}`}>{m.time}</div>
                          </div>
                        </div>
                      ))}
                      {typing && (
                        <div className="flex justify-start">
                          <div className="bg-white dark:bg-[#1b2440] ring-1 ring-[#e3e6f0] dark:ring-white/[.09] rounded-[16px] rounded-bl-[6px] px-3.5 py-[11px]">
                            <div className="flex gap-1 items-center">
                              <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                              <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: "120ms" }} />
                              <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: "240ms" }} />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* quick replies */}
                  <div className="px-3.5 pt-2.5 pb-1 bg-[#f6f7fb] dark:bg-[#10172c] border-t border-[#e5e7ef] dark:border-white/[.08] flex flex-wrap gap-1.5">
                    {quickReplies.map(q => (
                      <button
                        key={q}
                        onClick={() => send(q)}
                        className="text-[11.8px] font-[600] px-2.5 py-1.5 rounded-full bg-white dark:bg-white/[.06] ring-1 ring-[#dde0ea] dark:ring-white/[.12] text-[#3b415b] dark:text-zinc-200 hover:bg-[#f2f3f9] dark:hover:bg-white/[0.1] transition"
                      >{q}</button>
                    ))}
                  </div>

                  {/* Input */}
                  <form
                    onSubmit={(e) => { e.preventDefault(); send(); }}
                    className="px-3 py-3 bg-white dark:bg-[#141c33] border-t border-[#e4e6ef] dark:border-white/[.09] flex items-center gap-2"
                  >
                    <input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Message Ava…"
                      className="flex-1 h-11 rounded-full bg-[#f2f3f8] dark:bg-white/[.058] ring-1 ring-[#dde0ea] dark:ring-white/[.11] px-4 text-[14px] text-[#1d2338] dark:text-zinc-100 placeholder:text-zinc-500 outline-none focus:ring-[#8b8dff]"
                    />
                    <button
                      type="submit"
                      aria-label="Send"
                      className="w-11 h-11 rounded-full text-white flex items-center justify-center shadow-[0_8px_22px_rgba(84,86,245,.33)] disabled:opacity-50"
                      disabled={!input.trim()}
                      style={{ background: "linear-gradient(135deg,#5255f6,#6d65ff 60%, #1dcea9 150%)" }}
                    >
                      <FontAwesomeIcon icon={faPaperPlane} className="text-[14px] -ml-[1px]" />
                    </button>
                  </form>
                  <div className="px-4 pb-3 pt-0 bg-white dark:bg-[#141c33] text-[11.4px] text-[#7d8397] dark:text-zinc-400 flex items-center justify-between">
                    <span className="flex items-center gap-1.5"><FontAwesomeIcon icon={faFaceSmile} className="opacity-80" /> Powered by MainCrafts</span>
                    <a href="mailto:hello@maincrafts.studio" className="hover:underline flex items-center gap-1"><FontAwesomeIcon icon={faEnvelope} /> Email us</a>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher FAB */}
      <button
        onClick={() => setOpen(o => !o)}
        aria-label="Open live chat"
        aria-expanded={open}
        className="fixed left-4 sm:left-5 bottom-5 z-[71] inline-flex items-center gap-2.5 rounded-full px-[18px] h-[52px] text-[14.2px] font-[700] text-white shadow-[0_16px_38px_rgba(57,58,220,.34)] hover:-translate-y-[1px] active:translate-y-[0px] transition-all"
        style={{ background: "linear-gradient(135deg,#4f52f3 0%, #6a65ff 52%, #1fceaa 145%)" }}
      >
        <span className="relative">
          <FontAwesomeIcon icon={faComments} className="text-[16px]" />
          {unread && !open && (
            <span className="absolute -top-1 -right-1 w-[9px] h-[9px] bg-[#ff5d6a] rounded-full ring-2 ring-white dark:ring-[#141c33]" />
          )}
        </span>
        <span className="pr-0.5">{open ? "Hide chat" : "Chat with us"}</span>
      </button>
    </>
  );
}

export default function App() {
  const { dark, setDark } = useTheme();
  const [preReady, setPreReady] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const id = setTimeout(() => setPreReady(true), 1080);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    AOS.init({ duration: 700, easing: "ease-out-cubic", once: true, offset: 60 });
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 640);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  const services: ServiceItem[] = useMemo(() => ([
    {
      id: "web",
      title: "Web Development",
      desc: "Production-grade web apps with React, Next.js, and edge delivery. Thoughtful UX, blazing Lighthouse scores.",
      icon: faCode,
      bullets: ["Next.js / React / TypeScript", "Design systems & accessibility", "SEO, analytics, performance"]
    },
    {
      id: "mobile",
      title: "Mobile App Development",
      desc: "Fast, native-feel apps for iOS & Android with offline reliability, delightful motion, and clean architecture.",
      icon: faMobileScreenButton,
      bullets: ["React Native / Flutter", "App Store ready", "Push, auth, payments"]
    },
    {
      id: "design",
      title: "UI/UX Design",
      desc: "Research-led interfaces with crisp visual systems. We map flows, prototype fast, and ship with confidence.",
      icon: faPalette,
      bullets: ["User flows & wireframes", "High-fidelity Figma kits", "Usability validation"]
    },
    {
      id: "digital",
      title: "Digital Solutions",
      desc: "APIs, cloud infrastructure, automation and integrations that scale with you – secure and observable.",
      icon: faGlobe,
      bullets: ["Cloud & serverless", "API / integrations", "Monitoring & security"]
    },
  ]), []);

  return (
    <div className="min-h-screen bg-[#fbfbfe] text-[#12182c] dark:bg-[#0b101c] dark:text-zinc-100">
      <Preloader ready={preReady} />

      <div className="relative overflow-x-clip">
        {/* background decorative orbs */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 right-[-110px] w-[520px] h-[520px] rounded-full blur-[120px] opacity-[0.50] dark:opacity-[0.22]"
               style={{ background: "radial-gradient(circle at 30% 30%, #99a2ff, #5b5bf7 45%, transparent 70%)"}} />
          <div className="absolute top-[520px] left-[-100px] w-[420px] h-[420px] rounded-full blur-[100px] opacity-[0.35] dark:opacity-[0.16]"
               style={{ background: "radial-gradient(circle, #3fe2c0, transparent 68%)"}} />
        </div>

        <Header dark={dark} setDark={setDark} />

        {/* HERO */}
        <section id="home" className="relative mesh-hero">
          <div className="grid-faint absolute inset-0 opacity-[.9] dark:opacity-[.38]" />
          <div className="relative mx-auto max-w-7xl px-5 lg:px-8 pt-14 md:pt-24 pb-20 md:pb-28">
            <div className="grid lg:grid-cols-[1.08fr_.92fr] gap-14 lg:gap-10 items-center">
              {/* Left */}
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: .65, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#d7d9e7] dark:border-white/[.13] bg-white/70 dark:bg-white/[.045] backdrop-blur px-3 py-[7px] text-[12.4px] font-[620] text-[#505879] dark:text-zinc-300 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,.6)]" />
                    Now booking Q1 2026 builds
                    <span className="text-zinc-400">•</span>
                    <span className="text-[#4a4def] dark:text-[#a2a6ff]">New: CraftKit DS</span>
                  </div>

                  <h1 className="display mt-6 text-[46px] sm:text-[64px] lg:text-[80px] leading-[0.93] tracking-[-0.025em] text-[#0f1530] dark:text-white">
                    Build Smarter<br />
                    with <span className="relative inline-block">
                      <span className="relative z-10"
                        style={{
                          background: "linear-gradient(92deg, #5353f7 0%, #7a66ff 45%, #19c4a8 105%)",
                          WebkitBackgroundClip: "text",
                          backgroundClip: "text",
                          color: "transparent"
                        }}
                      >MainCrafts</span>
                      <span aria-hidden className="absolute left-0 right-0 bottom-[.12em] h-[.34em] bg-[#d9dbff] dark:bg-[#5b5bf7]/25 -z-0 rounded-[8px]" />
                    </span>
                  </h1>

                  <p className="mt-6 max-w-xl text-[17.8px] leading-relaxed text-[#4f5774] dark:text-zinc-300">
                    Empowering businesses with innovative digital solutions, scalable technology, and modern web experiences. We craft products people genuinely love to use.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3.5">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-full px-[22px] py-[14px] text-[14.8px] font-[740] text-white shadow-[0_14px_34px_rgba(85,85,247,0.35)] hover:translate-y-[-1px] transition"
                      style={{ background: "linear-gradient(135deg, #5656f8 0%, #6a64ff 54%, #25d1b6 140%)" }}
                    >
                      Get Started
                      <FontAwesomeIcon icon={faArrowRight} className="text-[12px] opacity-90" />
                    </a>
                    <a
                      href="#features"
                      className="inline-flex items-center gap-2 rounded-full px-[22px] py-[14px] text-[14.7px] font-[680] bg-white dark:bg-white/[.06] text-[#232943] dark:text-zinc-100 ring-1 ring-[#dce0ec] dark:ring-white/14 hover:bg-[#f5f6fb] dark:hover:bg-white/[.1] transition"
                    >
                      Learn More
                    </a>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13.5px] text-[#5a637f] dark:text-zinc-400">
                    <span className="inline-flex items-center gap-2"><FontAwesomeIcon icon={faCheck} className="text-emerald-500" /> SOC2-ready security</span>
                    <span className="inline-flex items-center gap-2"><FontAwesomeIcon icon={faCheck} className="text-emerald-500" /> 14-day delivery sprints</span>
                    <span className="inline-flex items-center gap-2"><FontAwesomeIcon icon={faCheck} className="text-emerald-500" /> Fixed, transparent pricing</span>
                  </div>

                  <div className="mt-9 flex items-center gap-5">
                    <div className="flex -space-x-3">
                      {[
                        "https://i.pravatar.cc/80?img=12",
                        "https://i.pravatar.cc/80?img=33",
                        "https://i.pravatar.cc/80?img=5",
                        "https://i.pravatar.cc/80?img=16",
                      ].map((s, i) => (
                        <img key={i} src={s} alt="" className="w-9 h-9 rounded-full ring-[3px] ring-[#fbfbfe] dark:ring-[#0b101c] object-cover" />
                      ))}
                    </div>
                    <div className="text-[13.4px] text-[#5b637d] dark:text-zinc-400">
                      <div className="font-[690] text-[#2b3048] dark:text-zinc-200">Trusted by 120+ teams</div>
                      <div className="text-[12.6px]">4.9/5 avg. satisfaction</div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right visual */}
              <div className="relative">
                <motion.div
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: .8, delay: .12 }}
                  className="relative"
                >
                  {/* floating stats */}
                  <div className="absolute -left-4 md:-left-10 top-10 glass rounded-[16px] px-4 py-3 shadow-[0_18px_50px_rgba(18,24,54,.13)] float-y z-10 hidden sm:block">
                    <div className="text-[11.6px] text-[#677090] dark:text-zinc-400">Core Web Vitals</div>
                    <div className="text-[20px] font-[760] tracking-tight text-[#1a2140] dark:text-white">98 / 100</div>
                    <div className="text-[11.6px] text-emerald-600 dark:text-emerald-400 font-[630]">↑ 2.1x faster</div>
                  </div>

                  <div className="absolute -right-4 md:-right-8 bottom-16 glass rounded-[16px] px-4 py-3 shadow-[0_18px_50px_rgba(18,24,54,.13)] float-y z-10" style={{ animationDelay: "1.2s" }}>
                    <div className="text-[11.4px] text-[#677090] dark:text-zinc-400">Uptime (90d)</div>
                    <div className="text-[20px] font-[760] tracking-tight text-[#1a2140] dark:text-white">99.99%</div>
                    <div className="text-[11.6px] text-[#62708d] dark:text-zinc-400">Zero P0 incidents</div>
                  </div>

                  {/* main dashboard mock */}
                  <div className="relative rounded-[26px] bg-white dark:bg-[#11182d] shadow-[0_40px_90px_rgba(20,28,56,.19)] ring-1 ring-[#dfe3ef] dark:ring-white/10 overflow-hidden">
                    <div className="border-b border-[#e8eaf3] dark:border-white/10 px-5 py-3.5 flex items-center justify-between bg-[#fbfbfe] dark:bg-white/[.03]">
                      <div className="flex items-center gap-2.5">
                        <span className="w-3 h-3 rounded-full bg-[#ff6b6f]" />
                        <span className="w-3 h-3 rounded-full bg-[#ffcf4b]" />
                        <span className="w-3 h-3 rounded-full bg-[#33d58a]" />
                        <span className="ml-3 text-[12.8px] font-[620] text-[#727897] dark:text-zinc-400">craftstudio.maincrafts.app</span>
                      </div>
                      <div className="text-[11.5px] font-mono text-zinc-400">LIVE</div>
                    </div>

                    <div className="px-6 py-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-[12.6px] text-[#6b718c] dark:text-zinc-400">Product analytics</div>
                          <div className="text-[28px] font-[790] tracking-[-0.017em] text-[#18203a] dark:text-white">Growth OS</div>
                        </div>
                        <div className="text-right">
                          <div className="text-[12.4px] text-[#6b718c] dark:text-zinc-400">Conversion</div>
                          <div className="text-[21px] font-[760] text-[#23b793]">+34.2%</div>
                        </div>
                      </div>

                      {/* mini chart */}
                      <div className="mt-6 h-28 rounded-[14px] bg-gradient-to-b from-[#f2f3fb] to-[#f7f7fb] dark:from-white/[.05] dark:to-white/[.025] border border-[#e6e8f2] dark:border-white/10 relative overflow-hidden">
                        <svg viewBox="0 0 600 110" className="w-full h-full">
                          <defs>
                            <linearGradient id="mcLine" x1="0" x2="1">
                              <stop offset="0%" stopColor="#5b5bf7"/>
                              <stop offset="100%" stopColor="#19c4a8"/>
                            </linearGradient>
                          </defs>
                          <path d="M0 77 C45 71, 90 44, 135 49 C182 54, 210 26, 258 31 C308 36, 330 18, 380 25 C430 32, 466 8, 515 18 C547 25, 573 19, 600 24"
                                fill="none" stroke="url(#mcLine)" strokeWidth="3"/>
                          <path d="M0 77 C45 71, 90 44, 135 49 C182 54, 210 26, 258 31 C308 36, 330 18, 380 25 C430 32, 466 8, 515 18 C547 25, 573 19, 600 24 L600 110 L0 110Z"
                                fill="url(#mcLine)" opacity=".11"/>
                        </svg>
                        <div className="absolute right-3 top-3 text-[11px] px-2 py-1 rounded-full bg-white dark:bg-white/10 ring-1 ring-[#e1e4ef] dark:ring-white/10 text-[#5a607c] dark:text-zinc-300 font-[620]">
                          Real-time
                        </div>
                      </div>

                      <div className="mt-5 grid grid-cols-3 gap-3 text-[12.7px]">
                        {[
                          { k: "Active users", v: "24.8k" },
                          { k: "TTFB", v: "62ms" },
                          { k: "Error rate", v: "0.02%" },
                        ].map((s) => (
                          <div key={s.k} className="rounded-[12px] bg-[#f6f7fc] dark:bg-white/[.04] border border-[#e6e8f2] dark:border-white/10 px-3 py-2.5">
                            <div className="text-[#707696] dark:text-zinc-400">{s.k}</div>
                            <div className="font-[740] text-[#18213a] dark:text-zinc-100">{s.v}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Logos strip */}
        <section className="border-y border-[#e5e8f1] dark:border-white/[.09] bg-white/70 dark:bg-white/[0.022]">
          <div className="mx-auto max-w-7xl px-5 lg:px-8 py-7 md:py-8">
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-[13.3px] font-[620] text-[#7a8199] dark:text-zinc-400">
              <span className="text-[#9aa0b4]">Trusted by product teams at</span>
              <span className="text-[#2b3247] dark:text-zinc-200 font-[730]">LumaBank</span>
              <span className="text-[#2b3247] dark:text-zinc-200 font-[730]">Orbit</span>
              <span className="text-[#2b3247] dark:text-zinc-200 font-[730]">Northwind</span>
              <span className="text-[#2b3247] dark:text-zinc-200 font-[730]">Brightline</span>
              <span className="text-[#2b3247] dark:text-zinc-200 font-[730]">Atlas Health</span>
              <span className="text-[#2b3247] dark:text-zinc-200 font-[730]">Velvet</span>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="relative py-[96px] md:py-[122px]">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="max-w-[760px]" data-aos="fade-up">
              <div className="inline-flex items-center gap-2 text-[12.5px] font-[710] tracking-wider text-[#5658ee] dark:text-[#a4a6ff] uppercase">
                <FontAwesomeIcon icon={faWandMagicSparkles} /> Platform features
              </div>
              <h2 className="display mt-3 text-[34px] sm:text-[44px] md:text-[52px] tracking-[-0.022em] text-[#131b34] dark:text-white leading-[1.05]">
                Built for speed, scale, and serious craft.
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-[#56607b] dark:text-zinc-300 max-w-2xl">
                Every MainCrafts build ships with strong fundamentals baked in — performance, accessibility, and security by default.
              </p>
            </div>

            <div className="mt-12 grid md:grid-cols-2 xl:grid-cols-4 gap-5 md:gap-6">
              {[
                { icon: faRocket, title: "Fast Performance", desc: "Optimized solutions for speed and efficiency. Sub-100ms edge rendering and intelligent caching." },
                { icon: faMobileScreenButton, title: "Responsive Design", desc: "Perfect experience across all devices. Pixel-precise from 320px to 4K." },
                { icon: faServer, title: "Scalable Solutions", desc: "Built to grow with your business. Elastic infra, clean data models, predictable costs." },
                { icon: faShieldHalved, title: "Secure Platform", desc: "Enterprise-grade security and reliability. Audited dependencies, RLS, SOC2-ready." },
              ].map((f, i) => (
                <div
                  key={f.title}
                  data-aos="fade-up"
                  data-aos-delay={i * 70}
                  className="group relative rounded-[24px] bg-white dark:bg-[#121a31] ring-1 ring-[#e3e6f0] dark:ring-white/[.09] p-7 shadow-[0_14px_40px_rgba(20,28,56,0.065)] hover:-translate-y-1.5 hover:shadow-[0_28px_68px_rgba(20,28,56,0.11)] transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-[14px] flex items-center justify-center text-white text-[18px] mb-5 shadow-[0_10px_28px_rgba(83,83,247,.28)]"
                       style={{ background: "linear-gradient(135deg,#6161fb 0%, #7d6dff 55%, #26d2b8 130%)" }}>
                    <FontAwesomeIcon icon={f.icon} />
                  </div>
                  <div className="text-[18.8px] font-[730] text-[#18203b] dark:text-white tracking-[-0.011em]">{f.title}</div>
                  <p className="mt-2.5 text-[14.9px] leading-relaxed text-[#5b637e] dark:text-zinc-300">{f.desc}</p>
                  <div className="mt-4 text-[13.8px] font-[650] text-[#4b4eef] dark:text-[#a5a8ff] flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                    Learn more <span>→</span>
                  </div>
                </div>
              ))}
            </div>

            {/* stats row */}
            <div data-aos="fade-up" className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 rounded-[24px] bg-[#f3f4f9] dark:bg-white/[.035] ring-1 ring-[#e2e5ef] dark:ring-white/[.08] px-6 md:px-10 py-8">
              {[
                { n: 120, suffix: "+", label: "Projects shipped" },
                { n: 98, suffix: "%", label: "Client retention" },
                { n: 62, suffix: "ms", label: "Avg. TTFB" },
                { n: 24, suffix: "/7", label: "Support SLA" },
              ].map((s) => (
                <div key={s.label} className="text-center md:text-left">
                  <div className="text-[34px] sm:text-[40px] font-[800] tracking-[-0.022em] text-[#17203b] dark:text-white">
                    <CountUp end={s.n} suffix={s.suffix} />
                  </div>
                  <div className="text-[13.6px] text-[#60687f] dark:text-zinc-400">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="py-[92px] md:py-[112px] bg-[#f6f7fb] dark:bg-[#0d1324] border-y border-[#e5e7f0] dark:border-white/[.07]">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-10" data-aos="fade-up">
              <div>
                <div className="text-[12.5px] font-[710] tracking-wider uppercase text-[#595ae7] dark:text-[#a5a8ff]">Services</div>
                <h3 className="display text-[33px] md:text-[44px] tracking-[-0.020em] text-[#141c35] dark:text-white mt-2">Full-stack product craft</h3>
                <p className="text-[#5a627b] dark:text-zinc-300 mt-3 max-w-xl">From first wireframe to scaled production. One accountable team.</p>
              </div>
              <a href="#contact" className="text-[13.9px] font-[680] text-[#4949ee] dark:text-[#a9adff] hover:underline">View our process →</a>
            </div>

            <div className="grid lg:grid-cols-2 gap-5 md:gap-6">
              {services.map((s, i) => (
                <div
                  key={s.id}
                  data-aos="fade-up"
                  data-aos-delay={i * 60}
                  className="rounded-[22px] bg-white dark:bg-[#131b33] ring-1 ring-[#dce0ec] dark:ring-white/[.085] p-[26px] md:p-8 shadow-[0_16px_44px_rgba(20,28,56,.06)] hover:-translate-y-1 hover:shadow-[0_26px_70px_rgba(20,28,56,.10)] transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-[14px] bg-[#eef0ff] dark:bg-white/[.07] text-[#4c4ff3] dark:text-[#b5b8ff] flex items-center justify-center text-[18px]">
                      <FontAwesomeIcon icon={s.icon} />
                    </div>
                    <div className="flex-1">
                      <div className="text-[20.5px] font-[740] tracking-[-0.012em] text-[#18203b] dark:text-white">{s.title}</div>
                      <p className="mt-2 text-[15px] leading-relaxed text-[#56607b] dark:text-zinc-300">{s.desc}</p>
                      <ul className="mt-4 grid sm:grid-cols-2 gap-y-2 gap-x-5 text-[13.8px] text-[#525b74] dark:text-zinc-300">
                        {s.bullets.map(b => (
                          <li key={b} className="flex items-center gap-2">
                            <span className="w-[6px] h-[6px] rounded-full bg-[#22c7a6]" /> {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Showcase */}
        <section id="showcase" className="py-[96px] md:py-[118px]">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="max-w-2xl" data-aos="fade-up">
              <div className="text-[12.5px] font-[710] uppercase tracking-wider text-[#595ae7] dark:text-[#a5a8ff]">Selected work</div>
              <h3 className="display text-[34px] sm:text-[44px] tracking-[-0.020em] mt-2 text-[#141c35] dark:text-white">Recent launches teams love</h3>
            </div>

            <div className="mt-10 grid md:grid-cols-3 gap-5 md:gap-6">
              {[
                { 
                  name: "LumaBank Portal",
                  tag: "Fintech • Web App",
                  stat: "+41% conv.",
                  tone: "from-[#6a66ff] to-[#2bcfb4]"
                },
                { 
                  name: "Orbit Fleet",
                  tag: "Logistics • Mobile",
                  stat: "1.2M MAU",
                  tone: "from-[#ff8b5c] to-[#ff6d96]"
                },
                { 
                  name: "Atlas Health",
                  tag: "Healthcare • Design System",
                  stat: "A11y AA+",
                  tone: "from-[#5658ff] to-[#8c67ff]"
                },
              ].map((c, i) => (
                <article key={c.name} data-aos="fade-up" data-aos-delay={i*70}
                  className="group relative rounded-[24px] bg-white dark:bg-[#121a31] ring-1 ring-[#dde1ee] dark:ring-white/[.09] p-[22px] shadow-[0_14px_44px_rgba(20,28,56,.06)] hover:-translate-y-1.5 transition"
                >
                  <div className={`h-36 rounded-[16px] bg-gradient-to-br ${c.tone} relative overflow-hidden`}>
                    <div className="absolute inset-0 opacity-[.24]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.45) 1px, transparent 1px)", backgroundSize: "22px 22px"}}/>
                    <div className="absolute left-4 bottom-4 text-white/95 text-[13px] font-[640] bg-black/18 px-2.5 py-1 rounded-full backdrop-blur">{c.stat}</div>
                  </div>
                  <div className="pt-4">
                    <div className="text-[12.5px] text-[#6a718b] dark:text-zinc-400">{c.tag}</div>
                    <div className="text-[19px] font-[740] text-[#1a213b] dark:text-white mt-1">{c.name}</div>
                    <div className="text-[13.7px] font-[620] text-[#4d52f0] dark:text-[#a6a9ff] mt-2 group-hover:translate-x-0.5 transition">View case study →</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-[88px] bg-[#f6f7fb] dark:bg-[#0d1324] border-y border-[#e5e7f0] dark:border-white/[.07]">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid lg:grid-cols-[370px_1fr] gap-10 items-start">
              <div data-aos="fade-right">
                <div className="text-[12.5px] font-[710] uppercase tracking-wider text-[#595ae7] dark:text-[#a5a8ff]">Testimonials</div>
                <h3 className="display text-[34px] md:text-[41px] tracking-[-0.018em] mt-3 text-[#151d37] dark:text-white">People love building with us</h3>
                <p className="text-[#59617b] dark:text-zinc-300 mt-3">Reliable velocity, clear comms, and an absurd attention to detail.</p>
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                {[
                  { quote: "MainCrafts rebuilt our onboarding in 18 days. Activation is up 34% and support tickets dropped by half.", name: "Amira Solís", role: "VP Product, LumaBank"},
                  { quote: "The fastest agency I’ve worked with that also ships beautiful code. Our Core Web Vitals went green on day one.", name: "Jon Park", role: "CTO, Orbit"},
                ].map((t, i) => (
                  <div key={t.name} data-aos="fade-up" data-aos-delay={i*80}
                    className="rounded-[22px] bg-white dark:bg-[#121a33] ring-1 ring-[#dde1ee] dark:ring-white/[.085] p-6 shadow-[0_12px_40px_rgba(20,28,56,.06)]"
                  >
                    <div className="text-amber-400">★★★★★</div>
                    <p className="mt-3 text-[15.3px] leading-relaxed text-[#39425f] dark:text-zinc-300">“{t.quote}”</p>
                    <div className="mt-4 text-[14px] font-[680] text-[#1c2440] dark:text-zinc-100">{t.name}</div>
                    <div className="text-[13.2px] text-[#6a718b] dark:text-zinc-400">{t.role}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA / Contact */}
        <section id="contact" className="py-[96px] md:py-[120px]">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid lg:grid-cols-[1.05fr_.95fr] gap-12 items-start">
              <div data-aos="fade-up">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#eef0ff] dark:bg-white/[.06] text-[#4649d7] dark:text-[#b7b9ff] px-3 py-1.5 text-[12.8px] font-[670]">
                  <FontAwesomeIcon icon={faComments} /> Let’s talk
                </div>
                <h3 className="display mt-4 text-[38px] md:text-[52px] leading-[1.04] tracking-[-0.022em] text-[#141b34] dark:text-white">
                  Tell us about your next build
                </h3>
                <p className="mt-4 text-[17px] text-[#54607b] dark:text-zinc-300 max-w-xl">
                  Have a product idea, a redesign, or a deadline breathing down your neck? We’ll reply within one business day with a clear plan and estimate.
                </p>

                <div className="mt-8 grid sm:grid-cols-2 gap-4 text-[14.2px]">
                  <div className="rounded-[16px] bg-white dark:bg-[#121a31] ring-1 ring-[#dde1ec] dark:ring-white/[.085] px-4 py-4">
                    <div className="text-[#6a718b] dark:text-zinc-400 text-[12.6px]">Email</div>
                    <div className="font-[660] text-[#1d2440] dark:text-zinc-100">hello@maincrafts.studio</div>
                  </div>
                  <div className="rounded-[16px] bg-white dark:bg-[#121a31] ring-1 ring-[#dde1ec] dark:ring-white/[.085] px-4 py-4">
                    <div className="text-[#6a718b] dark:text-zinc-400 text-[12.6px]">HQ</div>
                    <div className="font-[660] text-[#1d2440] dark:text-zinc-100">Remote • GMT -5 to +2</div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-6 text-[13.8px] text-[#59617a] dark:text-zinc-400">
                  <span className="inline-flex items-center gap-2"><FontAwesomeIcon icon={faBolt} className="text-amber-500" /> 2-week kickoff</span>
                  <span className="inline-flex items-center gap-2"><FontAwesomeIcon icon={faLayerGroup} className="text-[#5b5bf7]" /> Design system included</span>
                  <span className="inline-flex items-center gap-2"><FontAwesomeIcon icon={faShieldHalved} className="text-emerald-500" /> NDA-friendly</span>
                </div>
              </div>

              {/* Contact form */}
              <form
                data-aos="fade-up"
                data-aos-delay="90"
                onSubmit={(e) => { e.preventDefault(); showToast("Thanks! We'll be in touch soon."); (e.target as HTMLFormElement).reset(); }}
                className="rounded-[26px] bg-white dark:bg-[#121a31] ring-1 ring-[#dfe3ee] dark:ring-white/[.09] shadow-[0_24px_70px_rgba(19,28,56,.09)] p-6 md:p-8"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="grid gap-1.5 text-[13.4px]">
                    <span className="text-[#5d657f] dark:text-zinc-300 font-[580]">Full name</span>
                    <input required placeholder="Ada Lovelace" className="h-12 rounded-[12px] bg-[#f5f6fb] dark:bg-white/[.05] ring-1 ring-[#dde1ec] dark:ring-white/[.11] px-3.5 outline-none focus:ring-[#8588ff] text-[14.8px] text-[#1d243b] dark:text-zinc-100 placeholder:text-zinc-400" />
                  </label>
                  <label className="grid gap-1.5 text-[13.4px]">
                    <span className="text-[#5d657f] dark:text-zinc-300 font-[580]">Work email</span>
                    <input required type="email" placeholder="ada@company.com" className="h-12 rounded-[12px] bg-[#f5f6fb] dark:bg-white/[.05] ring-1 ring-[#dde1ec] dark:ring-white/[.11] px-3.5 outline-none focus:ring-[#8588ff] text-[14.8px] text-[#1d243b] dark:text-zinc-100 placeholder:text-zinc-400" />
                  </label>
                  <label className="grid gap-1.5 text-[13.4px] sm:col-span-2">
                    <span className="text-[#5d657f] dark:text-zinc-300 font-[580]">Project type</span>
                    <select className="h-12 rounded-[12px] bg-[#f5f6fb] dark:bg-white/[.05] ring-1 ring-[#dde1ec] dark:ring-white/[.11] px-3.5 outline-none focus:ring-[#8588ff] text-[14.8px] text-[#1d243b] dark:text-zinc-100">
                      <option>Web Development</option>
                      <option>Mobile App Development</option>
                      <option>UI/UX Design</option>
                      <option>Digital Solutions</option>
                      <option>Other</option>
                    </select>
                  </label>
                  <label className="grid gap-1.5 text-[13.4px] sm:col-span-2">
                    <span className="text-[#5d657f] dark:text-zinc-300 font-[580]">Tell us a bit about it</span>
                    <textarea required rows={4} placeholder="Goals, timeline, budget range…" className="rounded-[12px] bg-[#f5f6fb] dark:bg-white/[.05] ring-1 ring-[#dde1ec] dark:ring-white/[.11] px-3.5 py-3 outline-none focus:ring-[#8588ff] text-[14.8px] text-[#1d243b] dark:text-zinc-100 placeholder:text-zinc-400 resize-y"/>
                  </label>
                </div>
                <div className="flex items-center justify-between flex-wrap gap-4 mt-5">
                  <p className="text-[12.6px] text-[#6d748c] dark:text-zinc-400">We usually reply in under 12 hours.</p>
                  <button className="px-5 py-[12.5px] rounded-full text-[14.4px] font-[720] text-white shadow-[0_12px_30px_rgba(89,89,247,.32)] hover:translate-y-[-1px] transition"
                    style={{ background: "linear-gradient(135deg, #5656f8 0%, #6a64ff 54%, #25d1b6 140%)" }}
                  >
                    Send message
                  </button>
                </div>
                <p className="mt-3 text-[11.9px] text-[#7b8198] dark:text-zinc-400">By submitting, you agree to our Privacy Policy. We never share your data.</p>
              </form>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-[#dfe3ee] dark:border-white/[.09] bg-[#f7f7fb] dark:bg-[#0b1121]">
          <div className="mx-auto max-w-7xl px-5 lg:px-8 py-14">
            <div className="grid md:grid-cols-2 lg:grid-cols-[1.3fr_.9fr_.9fr_.9fr] gap-10">
              <div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[13px] flex items-center justify-center text-white font-extrabold text-[15px]"
                    style={{ background: "linear-gradient(135deg,#5b5bf7 0%, #6d63ff 40%, #29d7b7 120%)" }}
                  >MC</div>
                  <span className="text-[18.5px] font-[750] tracking-tight text-[#18203b] dark:text-zinc-100">MainCrafts</span>
                </div>
                <p className="mt-4 text-[14.6px] leading-relaxed text-[#5b637d] dark:text-zinc-400 max-w-sm">
                  Crafting thoughtful digital products with performance, accessibility and polish baked in.
                </p>
                <div className="flex items-center gap-3 mt-5 text-zinc-500 dark:text-zinc-400">
                  {[
                    { icon: faXTwitter, label: "X / Twitter" },
                    { icon: faLinkedinIn, label: "LinkedIn" },
                    { icon: faGithub, label: "GitHub" },
                    { icon: faDribbble, label: "Dribbble" },
                  ].map(s => (
                    <a key={s.label} href="#" aria-label={s.label} className="w-9 h-9 rounded-full ring-1 ring-[#dde1ec] dark:ring-white/[.12] flex items-center justify-center hover:bg-white dark:hover:bg-white/[.06] transition bg-white/70 dark:bg-white/[.035]">
                      <FontAwesomeIcon icon={s.icon} />
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[12.4px] font-[740] uppercase tracking-wider text-[#80869d] dark:text-zinc-400">Company</div>
                <ul className="mt-3 grid gap-2.5 text-[14.7px] text-[#3d455f] dark:text-zinc-300">
                  <li><a className="hover:underline underline-offset-4" href="#features">Features</a></li>
                  <li><a className="hover:underline underline-offset-4" href="#services">Services</a></li>
                  <li><a className="hover:underline underline-offset-4" href="#showcase">Work</a></li>
                  <li><a className="hover:underline underline-offset-4" href="#contact">Contact</a></li>
                </ul>
              </div>
              <div>
                <div className="text-[12.4px] font-[740] uppercase tracking-wider text-[#80869d] dark:text-zinc-400">Services</div>
                <ul className="mt-3 grid gap-2.5 text-[14.7px] text-[#3d455f] dark:text-zinc-300">
                  <li><a className="hover:underline underline-offset-4" href="#services">Web Development</a></li>
                  <li><a className="hover:underline underline-offset-4" href="#services">Mobile App Development</a></li>
                  <li><a className="hover:underline underline-offset-4" href="#services">UI/UX Design</a></li>
                  <li><a className="hover:underline underline-offset-4" href="#services">Digital Solutions</a></li>
                </ul>
              </div>
              <div>
                <div className="text-[12.4px] font-[740] uppercase tracking-wider text-[#80869d] dark:text-zinc-400">Resources</div>
                <ul className="mt-3 grid gap-2.5 text-[14.7px] text-[#3d455f] dark:text-zinc-300">
                  <li><a className="hover:underline underline-offset-4" href="#">Privacy Policy</a></li>
                  <li><a className="hover:underline underline-offset-4" href="#">Terms & Conditions</a></li>
                  <li><a className="hover:underline underline-offset-4" href="#contact">Contact</a></li>
                  <li><a className="hover:underline underline-offset-4" href="#">Careers</a></li>
                </ul>
              </div>
            </div>

            <div className="mt-12 pt-7 border-t border-[#dde1ec] dark:border-white/[.09] flex flex-col md:flex-row items-center justify-between gap-4 text-[13.6px] text-[#6b718b] dark:text-zinc-400">
              <div>© 2025 MainCrafts. All Rights Reserved.</div>
              <div className="flex items-center gap-6">
                <a className="hover:underline" href="#">Privacy Policy</a>
                <a className="hover:underline" href="#">Terms & Conditions</a>
                <a className="hover:underline" href="#contact">Contact</a>
              </div>
            </div>
          </div>
        </footer>
      </div>

      {/* Scroll to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        className={`fixed right-5 bottom-5 z-40 w-12 h-12 rounded-full bg-[#1a2037] text-white shadow-[0_14px_34px_rgba(15,18,40,.28)] flex items-center justify-center transition-all duration-300 ${showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"}`}
      >
        <FontAwesomeIcon icon={faArrowUp} />
      </button>

      {/* LIVE CHAT - fully enabled */}
      <LiveChatWidget />

      {/* Toast */}
      <div className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] transition-all ${toast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"}`}>
        <div className="glass rounded-full px-4 py-2.5 text-[13.6px] font-[600] text-[#1e2440] dark:text-zinc-100 shadow-[0_18px_46px_rgba(18,24,54,.18)]">
          {toast}
        </div>
      </div>
    </div>
  );
}