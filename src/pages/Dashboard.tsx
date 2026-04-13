import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Zap, 
  Layout, 
  MessageSquare, 
  ArrowLeft, 
  Timer as TimerIcon, 
  CheckCircle2, 
  Lightbulb,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Trash2,
  Book,
  Wrench,
  Mail,
  GraduationCap
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  
  // Existing states
  const [isTravado, setIsTravado] = useState(false);
  const [materia, setMateria] = useState("");
  const [tempo, setTempo] = useState("");
  const [planoGerado, setPlanoGerado] = useState(false);
  const [diario, setDiario] = useState("");
  const [feedbackDiario, setFeedbackDiario] = useState("");

  // New states: Timer
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  
  // New states: Tasks
  const [tasks, setTasks] = useState<{ id: number; text: string; completed: boolean }[]>([]);
  const [newTask, setNewTask] = useState("");

  // Timer Logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (!isBreak) {
        setTimeLeft(5 * 60);
        setIsBreak(true);
      } else {
        setTimeLeft(25 * 60);
        setIsBreak(false);
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, isBreak]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resetTimer = () => {
    setIsActive(false);
    setIsBreak(false);
    setTimeLeft(25 * 60);
  };

  // Task Logic
  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTask.trim()) {
      setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
      setNewTask("");
    }
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const handleGerarPlano = (e: React.FormEvent) => {
    e.preventDefault();
    if (materia && tempo) {
      setPlanoGerado(true);
    }
  };

  const handleResponderDiario = () => {
    if (diario.toLowerCase().includes("cansado")) {
      setFeedbackDiario("Cansaço não é fracasso. Faça o mínimo hoje.");
    } else {
      setFeedbackDiario("Continue. Pequenos passos ainda são progresso.");
    }
  };

  const studyTips = [
    { title: "Técnica Feynman", desc: "Explique o conteúdo para si mesmo como se estivesse ensinando uma criança." },
    { title: "Active Recall", desc: "Em vez de apenas ler, tente lembrar o que estudou sem olhar o material." },
    { title: "Repetição Espaçada", desc: "Revise o conteúdo em intervalos: 1 dia, 3 dias, 1 semana, 1 mês." },
    { title: "Ambiente Limpo", desc: "Uma mesa organizada reduz a carga cognitiva e ajuda no foco." }
  ];

  const disciplinas = [
    { name: "Matemática", desc: "Exercícios e dicas." },
    { name: "Português", desc: "Gramática e redação." },
    { name: "Ciências", desc: "Resumos e experimentos." },
    { name: "História", desc: "Linha do tempo interativa." }
  ];

  const recursos = [
    { title: "Simulados Online", desc: "Pratique online agora." },
    { title: "Resumos Prontos", desc: "Revisão rápida para provas." },
    { title: "Dúvidas Frequentes", desc: "Respostas para suas perguntas." }
  ];

  return (
    <div className="min-h-screen py-12 px-4 md:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header / Back Button */}
        <div className="flex justify-between items-center">
          <button 
            onClick={() => navigate("/")}
            className="flex items-center text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Sair
          </button>
          <div className="flex items-center gap-2 text-white/90 font-bold text-xl">
            <GraduationCap className="w-8 h-8" />
            EstudaFácil
          </div>
        </div>

        {/* SEÇÃO 1: Título */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight drop-shadow-md">
            "Disciplina não é fazer com vontade. É fazer mesmo sem ela."
          </h1>
          <p className="text-white/70 mt-4 text-lg">Bem-vinda ao seu aplicativo de estudos!</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* COLUNA 1: Foco e Timer */}
          <div className="space-y-8">
            {/* Timer Pomodoro */}
            <motion.div whileHover={{ y: -5 }} className="glass-card">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3">
                  <TimerIcon className="w-5 h-5 text-red-600" />
                </div>
                <h2 className="text-xl font-bold">Foco (Pomodoro)</h2>
              </div>
              <div className="text-center">
                <div className="text-5xl font-mono font-bold mb-6 text-slate-800">
                  {formatTime(timeLeft)}
                </div>
                <div className="flex justify-center gap-4">
                  <button 
                    onClick={() => setIsActive(!isActive)}
                    className={`p-3 rounded-full transition-all ${isActive ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}
                  >
                    {isActive ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                  </button>
                  <button 
                    onClick={resetTimer}
                    className="p-3 bg-slate-100 text-slate-600 rounded-full hover:bg-slate-200 transition-all"
                  >
                    <RotateCcw className="w-6 h-6" />
                  </button>
                </div>
                <p className="mt-4 text-sm font-medium text-slate-500">
                  {isBreak ? "Em pausa..." : "Hora de focar!"}
                </p>
              </div>
            </motion.div>

            {/* Disciplinas */}
            <motion.div whileHover={{ y: -5 }} className="glass-card">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  <Book className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-xl font-bold">Disciplinas</h2>
              </div>
              <div className="space-y-3">
                {disciplinas.map((d, i) => (
                  <div key={i} className="p-3 bg-blue-50/50 rounded-xl border border-blue-100 hover:bg-blue-50 transition-colors cursor-pointer">
                    <h3 className="font-bold text-blue-900 text-sm">{d.name}</h3>
                    <p className="text-xs text-blue-700">{d.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* COLUNA 2 & 3: Planejamento, Tarefas e Recursos */}
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Checklist de Tarefas */}
              <motion.div whileHover={{ y: -5 }} className="glass-card">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center mr-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-xl font-bold">Tarefas de Hoje</h2>
                </div>
                
                <form onSubmit={addTask} className="flex gap-2 mb-4">
                  <input 
                    type="text" 
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="Nova tarefa..."
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                  <button type="submit" className="p-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all">
                    <Plus className="w-5 h-5" />
                  </button>
                </form>

                <div className="space-y-2 max-h-[180px] overflow-y-auto pr-2 custom-scrollbar">
                  {tasks.length === 0 && <p className="text-center text-slate-400 text-sm py-4">Nenhuma tarefa ainda.</p>}
                  {tasks.map(task => (
                    <div key={task.id} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg group">
                      <div className="flex items-center gap-3">
                        <input 
                          type="checkbox" 
                          checked={task.completed}
                          onChange={() => toggleTask(task.id)}
                          className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                        />
                        <span className={`text-sm ${task.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                          {task.text}
                        </span>
                      </div>
                      <button onClick={() => deleteTask(task.id)} className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Recursos Técnicos */}
              <motion.div whileHover={{ y: -5 }} className="glass-card">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                    <Wrench className="w-5 h-5 text-indigo-600" />
                  </div>
                  <h2 className="text-xl font-bold">Recursos</h2>
                </div>
                <div className="space-y-3">
                  {recursos.map((r, i) => (
                    <div key={i} className="p-3 bg-indigo-50/50 rounded-xl border border-indigo-100 hover:bg-indigo-50 transition-colors cursor-pointer">
                      <h3 className="font-bold text-indigo-900 text-sm">{r.title}</h3>
                      <p className="text-xs text-indigo-700">{r.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Diário e Plano */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div whileHover={{ y: -5 }} className="glass-card">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <MessageSquare className="w-5 h-5 text-purple-600" />
                  </div>
                  <h2 className="text-xl font-bold">Diário</h2>
                </div>
                <textarea 
                  value={diario}
                  onChange={(e) => setDiario(e.target.value)}
                  placeholder="Como você está hoje?"
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-500 outline-none transition-all min-h-[80px] text-sm mb-4"
                />
                <button onClick={handleResponderDiario} className="w-full py-2 bg-purple-600 text-white font-semibold rounded-xl shadow-md hover:bg-purple-700 transition-all text-sm">
                  Responder
                </button>
                {feedbackDiario && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`mt-3 p-2 px-4 rounded-lg border text-xs ${feedbackDiario.includes("Cansaço") ? "bg-amber-50 border-amber-100 text-amber-800" : "bg-emerald-50 border-emerald-100 text-emerald-800"}`}>
                    {feedbackDiario}
                  </motion.div>
                )}
              </motion.div>

              <motion.div whileHover={{ y: -5 }} className="glass-card">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <Layout className="w-5 h-5 text-blue-600" />
                  </div>
                  <h2 className="text-xl font-bold">Gerador de plano</h2>
                </div>
                <form onSubmit={handleGerarPlano} className="space-y-3">
                  <input 
                    type="text" 
                    value={materia}
                    onChange={(e) => setMateria(e.target.value)}
                    placeholder="Matéria"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    required
                  />
                  <input 
                    type="number" 
                    value={tempo}
                    onChange={(e) => setTempo(e.target.value)}
                    placeholder="Tempo (horas)"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    required
                  />
                  <button type="submit" className="w-full py-2 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 transition-all text-sm">Gerar plano</button>
                </form>
                {planoGerado && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100 text-blue-800 text-xs">
                    <p className="font-bold mb-1">Sugestão:</p>
                    <p>• 25m estudo / 5m pausa</p>
                    <p>• Repita até completar {tempo}h.</p>
                  </motion.div>
                )}
              </motion.div>
            </div>

            {/* Dicas e Contato */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-white font-bold text-lg flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-amber-300" />
                  Dicas de Estudo
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {studyTips.map((tip, idx) => (
                    <motion.div 
                      key={idx}
                      whileHover={{ scale: 1.02 }}
                      className="p-3 bg-white/20 backdrop-blur-md rounded-xl border border-white/10 flex gap-3"
                    >
                      <div>
                        <h4 className="font-bold text-white text-sm">{tip.title}</h4>
                        <p className="text-[11px] text-white/80 leading-relaxed">{tip.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-white font-bold text-lg flex items-center gap-2">
                  <Mail className="w-5 h-5 text-blue-300" />
                  Contato
                </h3>
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="p-6 bg-white/20 backdrop-blur-md rounded-2xl border border-white/10 text-center"
                >
                  <p className="text-white/90 text-sm mb-2">Dúvidas ou sugestões?</p>
                  <a href="mailto:contato@estudafacil.com" className="text-white font-bold hover:underline">
                    contato@estudafacil.com
                  </a>
                </motion.div>
                
                <div className="p-4 bg-orange-100/20 backdrop-blur-md rounded-xl border border-orange-200/20">
                   <div className="flex items-center gap-2 mb-2">
                     <Zap className="w-4 h-4 text-orange-300" />
                     <span className="text-white font-bold text-sm">Estou travado?</span>
                   </div>
                   <button 
                    onClick={() => setIsTravado(!isTravado)}
                    className="w-full py-2 bg-orange-500 text-white text-xs font-bold rounded-lg hover:bg-orange-600 transition-all"
                  >
                    {isTravado ? "Fechar Dica" : "Ver Dica Rápida"}
                  </button>
                  <AnimatePresence>
                    {isTravado && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden bg-white/90 p-3 rounded-lg mt-2 text-[11px] text-orange-900"
                      >
                        <p className="font-bold mb-1">Comece pequeno:</p>
                        <p>• Abra o material</p>
                        <p>• Leia 1 página</p>
                        <p>• Faça 1 exercício</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="pt-8 border-t border-white/10 text-center text-white/50 text-sm">
          <p>© 2026 EstudaFácil - Projeto SENAI</p>
          <p className="mt-1 text-[10px]">Organize seu tempo, faça pausas e revise sempre!</p>
        </footer>
      </div>
    </div>
  );
}

