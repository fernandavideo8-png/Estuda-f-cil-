import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-8 leading-tight">
          Você não está sem disciplina.<br />
          <span className="text-blue-200">Você está sem estrutura.</span>
        </h1>
        
        <button 
          onClick={() => navigate("/dashboard")}
          className="btn-primary"
        >
          Começar
        </button>
      </motion.div>
    </div>
  );
}
