'use client';
import { useState } from 'react';
import { Desafio } from '../public/interfaces'

interface ModalFiltroProps {
  isOpen: boolean;
  onClose: () => void;
  desafiosBase: Desafio[];
  onSelectDesafio: (desafio: Desafio) => void;
}

export default function ModalFiltro({ isOpen, onClose, desafiosBase, onSelectDesafio }: ModalFiltroProps) {
  const [dificuldade, setDificuldade] = useState('');
  
  // Filtra os desafios pela dificuldade selecionada
  const desafiosFiltrados = desafiosBase.filter(d => d?.dificuldade === dificuldade);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-gray-800 p-6 rounded-xl w-full max-w-sm border border-blue-500/30 shadow-2xl">
        <h2 className="text-xl font-bold mb-4 text-white">Alterar Nível</h2>
        
        <select 
          className="w-full p-3 bg-gray-900 rounded border border-gray-700 text-white mb-4"
          onChange={(e) => setDificuldade(e.target.value)}
          value={dificuldade}
        >
          <option value="">Selecione a Dificuldade</option>
          <option value="Fácil">Fácil</option>
          <option value="Médio">Médio</option>
          <option value="Difícil">Difícil</option>
        </select>

        {desafiosFiltrados.length > 0 && (
          <div className="space-y-2 mt-4 max-h-40 overflow-y-auto">
            <p className="text-xs text-gray-400 uppercase font-bold">Escolha o Desafio:</p>
            {desafiosFiltrados.map((d) => (
              <button
                key={d.id}
                onClick={() => { onSelectDesafio(d); onClose(); }}
                className="w-full text-left p-2 hover:bg-blue-600 bg-gray-700 rounded text-sm transition"
              >
                {d.titulo}
              </button>
            ))}
          </div>
        )}

        <button onClick={onClose} className="w-full mt-6 text-gray-400 text-sm hover:text-white transition">Fechar</button>
      </div>
    </div>
  );
}