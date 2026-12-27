import React, { useEffect, useMemo, useState } from "react";
import {
  BrainCircuit,
  BookOpen,
  Hash,
  Timer,
  Flame,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  RotateCcw,
  Search,
  Eye,
  EyeOff,
  Trophy,
  Code2,
  Copy,
  Check,
  Terminal,
  Sparkles,
} from "lucide-react";
import { SUBJECTS, QUESTIONS } from "./data/questions";
import { CODING_QUESTIONS } from "./data/codingQuestions";
import { LOGIC_CHALLENGES } from "./data/logicChallenges";

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function evaluateLogic(code, checks) {
  const results = checks.map((chk) => {
    const re = new RegExp(chk.pattern, "i");
    return {
      hint: chk.hint,
      passed: re.test(code),
    };
  });
  const passedCount = results.filter((r) => r.passed).length;
  return {
    results,
    passedCount,
    total: results.length,
    allPassed: passedCount === results.length,
  };
}

export default function App() {
  const [screen, setScreen] = useState("home"); // 'home' | 'code_quiz' | 'code_results' | 'quiz' | 'results' | 'study'
  const [practiceType, setPracticeType] = useState("code"); // 'code' | 'mcq'
  const [selectedSubjectId, setSelectedSubjectId] = useState(null);
  const [selectedUnits, setSelectedUnits] = useState([1, 2, 3, 4]);
  const [questionAmount, setQuestionAmount] = useState(10);
  const [timePerQ, setTimePerQ] = useState(0);

  // Logic challenge state
  const [codeSession, setCodeSession] = useState([]);
  const [cIndex, setCIndex] = useState(0);
  const [userCode, setUserCode] = useState("");
  const [checkResult, setCheckResult] = useState(null);
  const [aiFeedback, setAiFeedback] = useState("");
  const [checkingAi, setCheckingAi] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [codeLog, setCodeLog] = useState([]);
  const [copiedId, setCopiedId] = useState(null);

  // MCQ Quiz state
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [answersLog, setAnswersLog] = useState([]);
  const [reviewWrongOnly, setReviewWrongOnly] = useState(false);

  // Shared streak & timer
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);

  // Study state
  const [studySearch, setStudySearch] = useState("");
  const [hideAnswers, setHideAnswers] = useState(false);
  const [studyTab, setStudyTab] = useState("code");

  const selectedSubject = useMemo(
    () => SUBJECTS.find((s) => s.id === selectedSubjectId) || null,
    [selectedSubjectId]
  );

  const filteredLogicPool = useMemo(() => {
    if (!selectedSubjectId) return [];
    return LOGIC_CHALLENGES.filter(
      (q) => q.subject === selectedSubjectId && selectedUnits.includes(q.unit)
    );
  }, [selectedSubjectId, selectedUnits]);

  const filteredFullCodePool = useMemo(() => {
    if (!selectedSubjectId) return [];
    return CODING_QUESTIONS.filter(
      (q) => q.subject === selectedSubjectId && selectedUnits.includes(q.unit)
    );
  }, [selectedSubjectId, selectedUnits]);

  const filteredMcqPool = useMemo(() => {
    if (!selectedSubjectId) return [];
    return QUESTIONS.filter(
      (q) => q.subject === selectedSubjectId && selectedUnits.includes(q.unit)
    );
  }, [selectedSubjectId, selectedUnits]);

  const activePool = practiceType === "code" ? filteredLogicPool : filteredMcqPool;

  const handleSelectSubject = (id) => {
    setSelectedSubjectId(id);
    setSelectedUnits([1, 2, 3, 4]);
  };

  const toggleUnit = (u) => {
    setSelectedUnits((prev) => {
      if (prev.includes(u)) {
        return prev.length === 1 ? prev : prev.filter((x) => x !== u);
      }
      return [...prev, u].sort((a, b) => a - b);
    });
  };

  const copyText = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // ignore
    }
  };

  const startCodePractice = (customPool = null) => {
    const source = customPool || filteredLogicPool;
    if (source.length === 0) return;
    const shuffled = shuffle(source);
    const count =
      questionAmount === "All"
        ? shuffled.length
        : Math.min(Number(questionAmount), shuffled.length);
    const picked = shuffled.slice(0, count);
    setCodeSession(picked);
    setCIndex(0);
    setUserCode(picked[0]?.starter || "");
    setCheckResult(null);
    setAiFeedback("");
    setShowSolution(false);
    setStreak(0);
    setBestStreak(0);
    setCodeLog([]);
    setTimeLeft(timePerQ);
    setReviewWrongOnly(false);
    setScreen("code_quiz");
  };

  const startMcqQuiz = (customPool = null) => {
    const source = customPool || filteredMcqPool;
    if (source.length === 0) return;
    const shuffled = shuffle(source);
    const count =
      questionAmount === "All"
        ? shuffled.length
        : Math.min(Number(questionAmount), shuffled.length);
    setQuizQuestions(shuffled.slice(0, count));
    setQIndex(0);
    setSelectedOpt(null);
    setSubmitted(false);
    setStreak(0);
    setBestStreak(0);
    setAnswersLog([]);
    setTimeLeft(timePerQ);
    setReviewWrongOnly(false);
    setScreen("quiz");
  };

  const handleStartSession = () => {
    if (practiceType === "code") startCodePractice();
    else startMcqQuiz();
  };

  const startStudy = () => {
    if (!selectedSubjectId) return;
    setStudySearch("");
    setHideAnswers(false);
    setStudyTab(practiceType);
    setScreen("study");
  };

  const currentCodeQ = codeSession[cIndex] || null;
  const currentQ = quizQuestions[qIndex] || null;

  const handleCheckMyCode = () => {
    if (!currentCodeQ) return;
    const res = evaluateLogic(userCode, currentCodeQ.checks);
    setCheckResult(res);
  };

  const handleAiCheck = async () => {
    if (!currentCodeQ || checkingAi || !userCode.trim()) return;
    setCheckingAi(true);
    setAiFeedback("");
    try {
      const res = await fetch("https://koloai.vercel.app/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "qa",
          messages: [
            {
              role: "user",
              content: `Check my ${currentCodeQ.lang} logic for "${currentCodeQ.title}" (${currentCodeQ.prompt}). Reply in 2-3 short lines: is the logic right or what bug is there?\n\nMy code:\n${userCode}`,
            },
          ],
        }),
      });
      const json = await res.json();
      setAiFeedback(json?.data?.reply || json?.error || "Could not reach Kolo AI.");
    } catch {
      setAiFeedback("Offline — using instant local logic checker above.");
    } finally {
      setCheckingAi(false);
    }
  };

  const goNextCode = (solvedOverride = null) => {
    if (!currentCodeQ) return;
    const solved =
      solvedOverride !== null ? solvedOverride : Boolean(checkResult?.allPassed);
    const nextStreak = solved ? streak + 1 : 0;
    setStreak(nextStreak);
    setBestStreak((b) => Math.max(b, nextStreak));
    setCodeLog((prev) => [...prev, { q: currentCodeQ, userCode, solved }]);
    if (cIndex + 1 >= codeSession.length) {
      setScreen("code_results");
      return;
    }
    const nextQ = codeSession[cIndex + 1];
    setCIndex((i) => i + 1);
    setUserCode(nextQ?.starter || "");
    setCheckResult(null);
    setAiFeedback("");
    setShowSolution(false);
    setTimeLeft(timePerQ);
  };

  const submitMcqAnswer = (forcedTimeout = false) => {
    if (!currentQ || submitted) return;
    const chosen = forcedTimeout ? -1 : selectedOpt;
    if (chosen === null) return;
    const isCorrect = chosen === currentQ.ans;
    const nextStreak = isCorrect ? streak + 1 : 0;
    setStreak(nextStreak);
    setBestStreak((b) => Math.max(b, nextStreak));
    setAnswersLog((prev) => [...prev, { q: currentQ, chosen, isCorrect }]);
    setSubmitted(true);
  };

  const nextMcqQuestion = () => {
    if (qIndex + 1 >= quizQuestions.length) {
      setScreen("results");
      return;
    }
    setQIndex((i) => i + 1);
    setSelectedOpt(null);
    setSubmitted(false);
    setTimeLeft(timePerQ);
  };

  // Timer countdown
  useEffect(() => {
    if (timePerQ === 0) return;
    if (screen === "quiz" && !submitted) {
      if (timeLeft <= 0) {
        submitMcqAnswer(true);
        return;
      }
      const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
      return () => clearTimeout(id);
    }
    if (screen === "code_quiz" && !checkResult?.allPassed) {
      if (timeLeft <= 0) {
        handleCheckMyCode();
        setShowSolution(true);
        return;
      }
      const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
      return () => clearTimeout(id);
    }
  }, [screen, timePerQ, submitted, checkResult, timeLeft]);

  // Keyboard shortcuts in MCQ Quiz
  useEffect(() => {
    if (screen !== "quiz" || !currentQ) return;
    const onKeyDown = (e) => {
      if (!submitted && ["1", "2", "3", "4"].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < currentQ.options.length) setSelectedOpt(idx);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (!submitted && selectedOpt !== null) submitMcqAnswer(false);
        else if (submitted) nextMcqQuestion();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [screen, currentQ, submitted, selectedOpt, qIndex]);

  const formatTime = (sec) => {
    if (sec >= 60) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${m}:${String(s).padStart(2, "0")}`;
    }
    return `${sec}s`;
  };

  // ================= HOME / CONFIG SCREEN =================
  if (screen === "home") {
    const amountChoices = practiceType === "code" ? [5, 10, "All"] : [15, 30, 50, "All"];
    const timerChoices =
      practiceType === "code"
        ? [
            { label: "Off", val: 0 },
            { label: "2m", val: 120 },
            { label: "5m", val: 300 },
          ]
        : [
            { label: "Off", val: 0 },
            { label: "30s", val: 30 },
            { label: "60s", val: 60 },
          ];

    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
        <div className="max-w-4xl mx-auto px-4 py-8 md:py-14 space-y-9 pb-12">
          <div className="text-center space-y-3">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Exam Prep Max
            </h1>
            <p className="text-slate-400 text-lg">
              Core Logic Coding Practice — Write the key logic, get instant checks.
            </p>
          </div>

          {/* 1. Practice Format */}
          <section className="space-y-3">
            <h2 className="flex items-center gap-2.5 text-xl font-bold text-slate-200">
              <Terminal className="w-6 h-6 text-cyan-400" />
              <span>1. Practice Format</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => {
                  setPracticeType("code");
                  setQuestionAmount(10);
                  setTimePerQ(0);
                }}
                className={`p-5 rounded-2xl border-2 text-left transition-all ${
                  practiceType === "code"
                    ? "border-cyan-500 bg-cyan-500/10 shadow-[0_0_15px_rgba(34,211,238,0.2)] text-white"
                    : "border-slate-800 bg-slate-800/50 hover:border-slate-700 text-slate-300"
                }`}
              >
                <div className="flex items-center gap-2 text-lg font-bold">
                  <Code2 className="w-5 h-5 text-cyan-400" />
                  <span>Logic Coding Challenges</span>
                </div>
                <div className="mt-1 text-xs text-slate-400">
                  Short 3–10 line core logic tasks with instant auto-checking (no boring boilerplate!)
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPracticeType("mcq");
                  setQuestionAmount(15);
                  setTimePerQ(0);
                }}
                className={`p-5 rounded-2xl border-2 text-left transition-all ${
                  practiceType === "mcq"
                    ? "border-indigo-500 bg-indigo-500/10 shadow-[0_0_15px_rgba(99,102,241,0.2)] text-white"
                    : "border-slate-800 bg-slate-800/50 hover:border-slate-700 text-slate-300"
                }`}
              >
                <div className="flex items-center gap-2 text-lg font-bold">
                  <BrainCircuit className="w-5 h-5 text-indigo-400" />
                  <span>Viva & Concept MCQs</span>
                </div>
                <div className="mt-1 text-xs text-slate-400">
                  97 rapid-fire viva & output questions based on all lab experiments
                </div>
              </button>
            </div>
          </section>

          {/* 2. Choose Subject */}
          <section className="space-y-4">
            <h2 className="flex items-center gap-2.5 text-xl font-bold text-slate-200">
              <BrainCircuit className="w-6 h-6 text-indigo-400" />
              <span>2. Choose Subject</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SUBJECTS.map((subj) => {
                const active = selectedSubjectId === subj.id;
                const logicCount = LOGIC_CHALLENGES.filter((q) => q.subject === subj.id).length;
                const fullCount = CODING_QUESTIONS.filter((q) => q.subject === subj.id).length;
                return (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() => handleSelectSubject(subj.id)}
                    className={`p-6 rounded-2xl border-2 text-left transition-all ${
                      active
                        ? "border-indigo-500 bg-indigo-500/10 shadow-[0_0_15px_rgba(99,102,241,0.2)] text-white"
                        : "border-slate-800 bg-slate-800/50 hover:border-slate-700 text-slate-300"
                    }`}
                  >
                    <div className="text-lg font-medium">{subj.name}</div>
                    <div className="mt-1 text-xs font-mono text-slate-400">
                      {subj.code} · {logicCount} Logic Tasks · {fullCount} Full Codes
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 3. Select Units */}
          {selectedSubject && (
            <section className="space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h2 className="flex items-center gap-2.5 text-xl font-bold text-slate-200">
                  <BookOpen className="w-6 h-6 text-emerald-400" />
                  <span>3. Select Units ({activePool.length} {practiceType === "code" ? "Challenges" : "MCQs"})</span>
                </h2>
                <button
                  type="button"
                  onClick={() => setSelectedUnits([1, 2, 3, 4])}
                  className="text-xs font-mono text-emerald-400 hover:underline"
                >
                  Select All
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                {selectedSubject.units.map((label, idx) => {
                  const unitNum = idx + 1;
                  const active = selectedUnits.includes(unitNum);
                  return (
                    <button
                      key={unitNum}
                      type="button"
                      onClick={() => toggleUnit(unitNum)}
                      className={`px-5 py-3 rounded-xl border-2 font-medium text-sm transition-all ${
                        active
                          ? "border-emerald-500 bg-emerald-500/10 text-emerald-400"
                          : "border-slate-800 bg-slate-800/50 hover:bg-slate-800 text-slate-300"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* 4. Parameters */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="flex items-center gap-2.5 text-xl font-bold text-slate-200">
                <Hash className="w-6 h-6 text-cyan-400" />
                <span>Question Amount</span>
              </h2>
              <div className="flex flex-wrap gap-3">
                {amountChoices.map((amt) => {
                  const active = questionAmount === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setQuestionAmount(amt)}
                      className={`px-5 py-3 rounded-xl border-2 font-bold text-sm transition-all ${
                        active
                          ? "border-cyan-500 bg-cyan-500/10 text-cyan-400"
                          : "border-slate-800 bg-slate-800/50 hover:bg-slate-800 text-slate-300"
                      }`}
                    >
                      {amt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="flex items-center gap-2.5 text-xl font-bold text-slate-200">
                <Timer className="w-6 h-6 text-rose-400" />
                <span>Time Per Question</span>
              </h2>
              <div className="flex flex-wrap gap-3">
                {timerChoices.map((t) => {
                  const active = timePerQ === t.val;
                  return (
                    <button
                      key={t.label}
                      type="button"
                      onClick={() => setTimePerQ(t.val)}
                      className={`px-5 py-3 rounded-xl border-2 font-bold text-sm transition-all ${
                        active
                          ? "border-rose-500 bg-rose-500/10 text-rose-400"
                          : "border-slate-800 bg-slate-800/50 hover:bg-slate-800 text-slate-300"
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Primary Action CTA Row */}
          <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="button"
              disabled={!selectedSubjectId || activePool.length === 0}
              onClick={handleStartSession}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 text-white text-xl font-bold shadow-lg active:scale-[0.98] transition-all disabled:opacity-35 disabled:cursor-not-allowed"
            >
              {practiceType === "code" ? "Start Logic Practice" : "Start MCQ Quiz"}
            </button>
            <button
              type="button"
              disabled={!selectedSubjectId}
              onClick={startStudy}
              className="w-full py-4 rounded-2xl border-2 border-emerald-500 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xl font-bold shadow-lg active:scale-[0.98] transition-all disabled:opacity-35 disabled:cursor-not-allowed"
            >
              Study All Programs
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ================= LOGIC CODING PRACTICE SCREEN =================
  if (screen === "code_quiz" && currentCodeQ) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 font-sans px-4 py-8 md:py-10">
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-slide">
          {/* Top Status Bar */}
          <div className="flex justify-between items-center bg-slate-800/50 p-4 rounded-2xl border border-slate-700 gap-3 flex-wrap">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setScreen("home")}
                className="p-2 rounded-xl bg-slate-900/70 border border-slate-700 text-slate-400 hover:text-white"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="text-lg font-bold text-slate-400">
                Logic: <span className="text-white">{cIndex + 1}</span> / {codeSession.length}
              </div>
              <div className="flex items-center gap-1.5 text-orange-400 font-bold bg-orange-500/10 px-3 py-1 rounded-full text-sm">
                <Flame className="w-4 h-4" />
                <span>{streak}</span>
              </div>
            </div>

            {timePerQ > 0 ? (
              <div
                className={`flex items-center gap-2 font-mono text-xl font-bold px-4 py-1.5 rounded-full border ${
                  timeLeft <= 15
                    ? "text-rose-400 border-rose-500/50 bg-rose-500/10"
                    : "text-cyan-400 border-cyan-500/50 bg-cyan-500/10"
                }`}
              >
                <Timer className="w-5 h-5" />
                <span>{formatTime(timeLeft)}</span>
              </div>
            ) : (
              <span className="text-xs font-mono text-cyan-300 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30">
                {selectedSubject?.name} · Unit {currentCodeQ.unit} · {currentCodeQ.lang.toUpperCase()}
              </span>
            )}
          </div>

          {/* Short Focused Prompt Card */}
          <div className="p-6 rounded-2xl border border-slate-700 bg-slate-800/50 space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-indigo-400">
              {currentCodeQ.title}
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white leading-snug">
              {currentCodeQ.prompt}
            </h2>
          </div>

          {/* Code Editor */}
          <div className="rounded-2xl border border-slate-700 bg-slate-950 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-800/70 border-b border-slate-800 text-xs font-mono text-slate-400">
              <span>Write Core Logic ({currentCodeQ.lang})</span>
              <button
                type="button"
                onClick={() => setUserCode(currentCodeQ.starter || "")}
                className="hover:text-white"
              >
                Reset Starter
              </button>
            </div>
            <textarea
              rows={9}
              value={userCode}
              onChange={(e) => setUserCode(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Tab") {
                  e.preventDefault();
                  const start = e.target.selectionStart;
                  const end = e.target.selectionEnd;
                  setUserCode(userCode.slice(0, start) + "    " + userCode.slice(end));
                  setTimeout(() => {
                    e.target.selectionStart = e.target.selectionEnd = start + 4;
                  }, 0);
                }
              }}
              className="w-full p-4 bg-transparent font-mono text-sm text-slate-100 focus:outline-none resize-y"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleCheckMyCode}
              className="flex-1 py-3.5 px-5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 text-white font-bold flex items-center justify-center gap-2 shadow-lg"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Check My Logic</span>
            </button>

            <button
              type="button"
              onClick={handleAiCheck}
              disabled={checkingAi}
              className="py-3.5 px-4 rounded-xl border border-cyan-500/50 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 font-bold flex items-center gap-2 disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              <span>{checkingAi ? "Checking..." : "AI Review"}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSolution((s) => !s)}
              className="py-3.5 px-4 rounded-xl border border-slate-700 bg-slate-800 text-slate-200 font-bold flex items-center gap-2"
            >
              {showSolution ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>{showSolution ? "Hide" : "Solution"}</span>
            </button>
          </div>

          {/* Instant Logic Check Feedback */}
          {checkResult && (
            <div
              className={`p-5 rounded-2xl border space-y-3 animate-fade-slide ${
                checkResult.allPassed
                  ? "border-emerald-500/50 bg-emerald-500/10"
                  : "border-rose-500/40 bg-rose-500/10"
              }`}
            >
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="font-bold text-lg flex items-center gap-2">
                  {checkResult.allPassed ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      <span className="text-emerald-300">
                        Logic Passed! ({checkResult.passedCount}/{checkResult.total} checks)
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-rose-400" />
                      <span className="text-rose-300">
                        Needs Fix ({checkResult.passedCount}/{checkResult.total} checks passed)
                      </span>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => goNextCode()}
                  className="px-5 py-2 rounded-xl bg-white text-slate-900 font-bold text-sm hover:bg-slate-200"
                >
                  {cIndex + 1 >= codeSession.length ? "Finish Session ->" : "Next Challenge ->"}
                </button>
              </div>

              <div className="space-y-1.5 text-sm">
                {checkResult.results.map((r, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-2 ${
                      r.passed ? "text-emerald-300" : "text-rose-300"
                    }`}
                  >
                    {r.passed ? <Check className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
                    <span>{r.hint}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {aiFeedback && (
            <div className="p-4 rounded-2xl border border-cyan-500/40 bg-cyan-500/10 text-sm text-cyan-100 whitespace-pre-wrap">
              <div className="font-bold text-cyan-300 mb-1">Kolo AI Feedback:</div>
              {aiFeedback}
            </div>
          )}

          {/* Reference Solution */}
          {showSolution && (
            <div className="rounded-2xl border border-emerald-500/40 bg-slate-950 overflow-hidden animate-fade-slide">
              <div className="flex items-center justify-between px-4 py-2.5 bg-emerald-950/40 border-b border-emerald-500/30 text-xs font-mono text-emerald-300">
                <span>Reference Logic ({currentCodeQ.lang})</span>
                <button
                  type="button"
                  onClick={() => copyText(currentCodeQ.solution, currentCodeQ.id)}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-500/20 hover:bg-emerald-500/30"
                >
                  {copiedId === currentCodeQ.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === currentCodeQ.id ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <pre className="p-4 overflow-x-auto font-mono text-xs md:text-sm leading-relaxed text-slate-100">
                {currentCodeQ.solution}
              </pre>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ================= LOGIC CODING RESULTS SCREEN =================
  if (screen === "code_results") {
    const solvedCount = codeLog.filter((a) => a.solved).length;
    const total = codeLog.length || 1;
    const pct = Math.round((solvedCount / total) * 100);
    const reviewItems = codeLog.filter((a) => !a.solved);
    const shownLog = reviewWrongOnly ? reviewItems : codeLog;

    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 font-sans px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-slide">
          <div className="text-center space-y-3">
            <Trophy className="w-12 h-12 mx-auto text-amber-400" />
            <h1 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Logic Session Complete
            </h1>
            <p className="text-slate-400">{selectedSubject?.name}</p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700 text-center">
              <div className="text-3xl font-extrabold text-cyan-400">{pct}%</div>
              <div className="text-xs text-slate-400 mt-1">Pass Rate</div>
            </div>
            <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700 text-center">
              <div className="text-3xl font-extrabold text-emerald-400">
                {solvedCount}/{total}
              </div>
              <div className="text-xs text-slate-400 mt-1">Logic Passed</div>
            </div>
            <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700 text-center">
              <div className="text-3xl font-extrabold text-orange-400">{bestStreak}</div>
              <div className="text-xs text-slate-400 mt-1">Best Streak</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => startCodePractice()}
              className="flex-1 py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>New Random Set</span>
            </button>
            {reviewItems.length > 0 && (
              <button
                type="button"
                onClick={() => startCodePractice(reviewItems.map((w) => w.q))}
                className="flex-1 py-3.5 px-4 rounded-xl border-2 border-rose-500/60 bg-rose-500/10 text-rose-300 font-bold"
              >
                Retry Missed ({reviewItems.length})
              </button>
            )}
            <button
              type="button"
              onClick={() => setScreen("home")}
              className="py-3.5 px-5 rounded-xl border border-slate-700 bg-slate-800 text-slate-200 font-bold"
            >
              Home
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-200">Review Solutions</h2>
              <button
                type="button"
                onClick={() => setReviewWrongOnly((v) => !v)}
                className="text-xs font-mono px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 text-slate-300"
              >
                {reviewWrongOnly ? "Show All" : `Missed Only (${reviewItems.length})`}
              </button>
            </div>

            {shownLog.map((item, i) => (
              <div
                key={i}
                className={`p-5 rounded-2xl border ${
                  item.solved
                    ? "border-emerald-500/30 bg-emerald-500/5"
                    : "border-rose-500/30 bg-rose-500/5"
                } space-y-3`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="font-bold text-white">{item.q.title}</div>
                  <button
                    type="button"
                    onClick={() => copyText(item.q.solution, `res-${i}`)}
                    className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-slate-300"
                  >
                    {copiedId === `res-${i}` ? "Copied" : "Copy Solution"}
                  </button>
                </div>
                <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 overflow-x-auto font-mono text-xs text-slate-200">
                  {item.q.solution}
                </pre>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ================= MCQ QUIZ SCREEN =================
  if (screen === "quiz" && currentQ) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 font-sans px-4 py-8 md:py-12">
        <div className="max-w-3xl mx-auto space-y-8 animate-fade-slide">
          <div className="flex justify-between items-center bg-slate-800/50 p-4 rounded-2xl border border-slate-700 gap-3 flex-wrap">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setScreen("home")}
                className="p-2 rounded-xl bg-slate-900/70 border border-slate-700 text-slate-400 hover:text-white"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="text-lg font-bold text-slate-400">
                Q: <span className="text-white">{qIndex + 1}</span> / {quizQuestions.length}
              </div>
              <div className="flex items-center gap-1.5 text-orange-400 font-bold bg-orange-500/10 px-3 py-1 rounded-full text-sm">
                <Flame className="w-4 h-4" />
                <span>{streak}</span>
              </div>
            </div>

            {timePerQ > 0 ? (
              <div
                className={`flex items-center gap-2 font-mono text-xl font-bold px-4 py-1.5 rounded-full border ${
                  timeLeft <= 5
                    ? "text-rose-400 border-rose-500/50 bg-rose-500/10"
                    : "text-cyan-400 border-cyan-500/50 bg-cyan-500/10"
                }`}
              >
                <Timer className="w-5 h-5" />
                <span>{timeLeft}s</span>
              </div>
            ) : (
              <span className="text-xs font-mono text-slate-400 px-3 py-1 rounded-full bg-slate-900/60 border border-slate-700">
                {selectedSubject?.name} · Unit {currentQ.unit}
              </span>
            )}
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-center leading-relaxed text-white">
            {currentQ.q}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOpt === idx;
              const isCorrectOpt = currentQ.ans === idx;

              let cardCls =
                "border-slate-700 bg-slate-800/50 hover:border-slate-500 hover:bg-slate-700/50 text-slate-200";
              if (!submitted && isSelected) {
                cardCls =
                  "border-indigo-500 bg-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.3)] text-white";
              } else if (submitted && isCorrectOpt) {
                cardCls =
                  "border-emerald-500 bg-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.4)] text-white";
              } else if (submitted && isSelected && !isCorrectOpt) {
                cardCls =
                  "border-rose-500 bg-rose-500/20 shadow-[0_0_20px_rgba(244,63,94,0.35)] text-white";
              } else if (submitted) {
                cardCls = "border-slate-800 bg-slate-900/50 opacity-50 text-slate-500";
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={submitted}
                  onClick={() => setSelectedOpt(idx)}
                  className={`p-6 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all ${cardCls}`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-8 h-8 shrink-0 rounded-lg bg-slate-900/50 border border-slate-600 text-slate-400 text-sm font-mono flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="font-medium leading-snug">{opt}</span>
                  </div>
                  {submitted && isCorrectOpt && (
                    <CheckCircle2 className="w-6 h-6 shrink-0 text-emerald-500 animate-bounce" />
                  )}
                  {submitted && isSelected && !isCorrectOpt && (
                    <XCircle className="w-6 h-6 shrink-0 text-rose-500" />
                  )}
                </button>
              );
            })}
          </div>

          {submitted && currentQ.exp && (
            <div className="p-4 rounded-2xl border border-slate-700 bg-slate-800/60 text-sm text-slate-300 animate-fade-slide">
              <span className="font-bold text-cyan-400">Explanation: </span>
              {currentQ.exp}
            </div>
          )}

          <div className="pt-4 h-20">
            {!submitted ? (
              <button
                type="button"
                disabled={selectedOpt === null}
                onClick={() => submitMcqAnswer(false)}
                className={`w-full py-4 rounded-xl text-xl font-bold transition-all ${
                  selectedOpt === null
                    ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                    : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg"
                }`}
              >
                Submit Answer (Enter)
              </button>
            ) : (
              <button
                type="button"
                onClick={nextMcqQuestion}
                className="w-full py-4 rounded-xl text-xl font-bold bg-white text-slate-900 hover:bg-slate-200 shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all"
              >
                {qIndex + 1 >= quizQuestions.length
                  ? "View Results (Enter)"
                  : "Next Question (Enter)"}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ================= MCQ RESULTS SCREEN =================
  if (screen === "results") {
    const correctCount = answersLog.filter((a) => a.isCorrect).length;
    const total = answersLog.length || 1;
    const pct = Math.round((correctCount / total) * 100);
    const wrongItems = answersLog.filter((a) => !a.isCorrect);
    const shownLog = reviewWrongOnly ? wrongItems : answersLog;

    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 font-sans px-4 py-8 md:py-12">
        <div className="max-w-3xl mx-auto space-y-8 animate-fade-slide">
          <div className="text-center space-y-3">
            <Trophy className="w-12 h-12 mx-auto text-amber-400" />
            <h1 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Session Complete
            </h1>
            <p className="text-slate-400">{selectedSubject?.name}</p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700 text-center">
              <div className="text-3xl font-extrabold text-cyan-400">{pct}%</div>
              <div className="text-xs text-slate-400 mt-1">Accuracy</div>
            </div>
            <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700 text-center">
              <div className="text-3xl font-extrabold text-emerald-400">
                {correctCount}/{total}
              </div>
              <div className="text-xs text-slate-400 mt-1">Score</div>
            </div>
            <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700 text-center">
              <div className="text-3xl font-extrabold text-orange-400">{bestStreak}</div>
              <div className="text-xs text-slate-400 mt-1">Best Streak</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => startMcqQuiz()}
              className="flex-1 py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>New Random Quiz</span>
            </button>
            {wrongItems.length > 0 && (
              <button
                type="button"
                onClick={() => startMcqQuiz(wrongItems.map((w) => w.q))}
                className="flex-1 py-3.5 px-4 rounded-xl border-2 border-rose-500/60 bg-rose-500/10 text-rose-300 font-bold"
              >
                Retry Wrong ({wrongItems.length})
              </button>
            )}
            <button
              type="button"
              onClick={() => setScreen("home")}
              className="py-3.5 px-5 rounded-xl border border-slate-700 bg-slate-800 text-slate-200 font-bold"
            >
              Home
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-200">Answer Review</h2>
              <button
                type="button"
                onClick={() => setReviewWrongOnly((v) => !v)}
                className="text-xs font-mono px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 text-slate-300"
              >
                {reviewWrongOnly ? "Show All" : `Wrong Only (${wrongItems.length})`}
              </button>
            </div>

            {shownLog.map((item, i) => (
              <div
                key={i}
                className={`p-5 rounded-2xl border ${
                  item.isCorrect
                    ? "border-emerald-500/30 bg-emerald-500/5"
                    : "border-rose-500/30 bg-rose-500/5"
                } space-y-2`}
              >
                <div className="font-semibold text-white">{item.q.q}</div>
                <div className="text-sm text-emerald-400">
                  Correct: {item.q.options[item.q.ans]}
                </div>
                {!item.isCorrect && (
                  <div className="text-sm text-rose-400">
                    Your answer:{" "}
                    {item.chosen === -1 ? "Timed Out" : item.q.options[item.chosen]}
                  </div>
                )}
                <div className="text-xs text-slate-400">{item.q.exp}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ================= STUDY MODE SCREEN =================
  const studyCodes = filteredFullCodePool.filter(
    (item) =>
      !studySearch.trim() ||
      item.title.toLowerCase().includes(studySearch.toLowerCase()) ||
      item.solution.toLowerCase().includes(studySearch.toLowerCase())
  );

  const studyMcqs = filteredMcqPool.filter(
    (item) =>
      !studySearch.trim() ||
      item.q.toLowerCase().includes(studySearch.toLowerCase()) ||
      item.options[item.ans].toLowerCase().includes(studySearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-slide">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-800/50 p-4 rounded-2xl border border-slate-700">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setScreen("home")}
              className="p-2 rounded-xl bg-slate-900/70 border border-slate-700 text-slate-400 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-white">
                {selectedSubject?.name} — Study Mode
              </h1>
              <div className="text-xs text-slate-400">
                {studyTab === "code" ? `${studyCodes.length} full programs` : `${studyMcqs.length} viva MCQs`}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStudyTab("code")}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${
                studyTab === "code"
                  ? "border-cyan-500 bg-cyan-500/15 text-cyan-300"
                  : "border-slate-700 bg-slate-800 text-slate-400"
              }`}
            >
              Full Codes ({studyCodes.length})
            </button>
            <button
              type="button"
              onClick={() => setStudyTab("mcq")}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${
                studyTab === "mcq"
                  ? "border-indigo-500 bg-indigo-500/15 text-indigo-300"
                  : "border-slate-700 bg-slate-800 text-slate-400"
              }`}
            >
              MCQs ({studyMcqs.length})
            </button>
            <button
              type="button"
              onClick={() => setHideAnswers((h) => !h)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 text-xs font-semibold"
            >
              {hideAnswers ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              <span>{hideAnswers ? "Show" : "Hide"}</span>
            </button>
          </div>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={studySearch}
            onChange={(e) => setStudySearch(e.target.value)}
            placeholder="Search programs, algorithms, commands, concepts..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-800/60 border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {studyTab === "code" ? (
          <div className="space-y-4">
            {studyCodes.map((item, idx) => (
              <div
                key={item.id}
                className="p-6 rounded-2xl border border-slate-800 bg-slate-800/40 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-mono text-cyan-400">
                    #{idx + 1} · Unit {item.unit} · {item.lang.toUpperCase()}
                  </span>
                  {!hideAnswers && (
                    <button
                      type="button"
                      onClick={() => copyText(item.solution, item.id)}
                      className="flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-slate-300 hover:text-white"
                    >
                      {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === item.id ? "Copied" : "Copy"}</span>
                    </button>
                  )}
                </div>
                <div className="text-lg font-bold text-white">{item.title}</div>
                {!hideAnswers && (
                  <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 overflow-x-auto font-mono text-xs md:text-sm leading-relaxed text-slate-100">
                    {item.solution}
                  </pre>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {studyMcqs.map((item, idx) => (
              <div
                key={item.id}
                className="p-6 rounded-2xl border border-slate-800 bg-slate-800/40 space-y-3"
              >
                <div className="text-xs font-mono text-slate-400">
                  Q{idx + 1} · Unit {item.unit}
                </div>
                <div className="text-lg font-semibold text-white">{item.q}</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {item.options.map((opt, oIdx) => {
                    const isRight = oIdx === item.ans;
                    return (
                      <div
                        key={oIdx}
                        className={`px-4 py-2.5 rounded-xl border text-sm ${
                          !hideAnswers && isRight
                            ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300 font-semibold"
                            : "border-slate-700/70 bg-slate-900/40 text-slate-400"
                        }`}
                      >
                        {oIdx + 1}. {opt}
                      </div>
                    );
                  })}
                </div>
                {!hideAnswers && (
                  <div className="text-xs text-cyan-300/90 pt-1">
                    Note: {item.exp}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
