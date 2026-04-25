'use client';
import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import UserForm from './components/userForm';
import ModalDesafio from './components/DesafioModal';
import ModalFiltro from './components/ModalFilter';
import { Desafio, Usuario } from './public/interfaces'

export default function Home() {
  const [usuarioLogado, setUsuarioLogado] = useState<Usuario>();
  const [desafioAtivo, setDesafioAtivo] = useState<Desafio | null>(null);
  const [todosDesafios, setTodosDesafios] = useState<Desafio[]>([]);
  const [respostaUser, setRespostaUser] = useState('');
  const [isModalCreateOpen, setModalCreateOpen] = useState(false);
  const [isModalFiltroOpen, setModalFiltroOpen] = useState(false);

  const carregarDados = useCallback(async () => {
    try {
      const res = await axios.get<Desafio[]>('http://localhost:3001/desafio');
      setTodosDesafios(res.data);
      if (!desafioAtivo) setDesafioAtivo(res.data[0]);
    } catch (e) { console.error(e); }
  },[]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get<Desafio[]>('http://localhost:3001/desafio');
        setTodosDesafios(res.data);
        setDesafioAtivo(prev => prev || res.data[0]);
      } catch (e) {
        console.error("Erro ao carregar desafios", e);
      }
    };
  
    if (usuarioLogado) {
      fetchData();
    }
  }, [usuarioLogado]); 

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-5xl font-black text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-500 uppercase">
        Desafios Matemáticos
      </h1>

      {!usuarioLogado ? (
        <div className="animate-in fade-in zoom-in duration-500">
          <UserForm onLoginSuccess={(user) => setUsuarioLogado(user)} />
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-10 animate-in slide-in-from-bottom-10 duration-700">
          <div className="flex justify-between items-center bg-gray-800 p-4 rounded-lg border border-blue-500/30">
            <p>Olá, <span className="text-blue-400 font-bold">{usuarioLogado.nome}</span></p>
          </div>

          <section className="bg-gray-800 p-8 rounded-lg border-t-4 border-green-500 shadow-2xl">
            <div className="flex justify-between items-start mb-8">
              <h2 className="text-2xl font-bold">Desafio Atual</h2>
              <div className="flex gap-2">
                <button onClick={() => setModalFiltroOpen(true)} className="bg-gray-700 px-4 py-2 rounded-lg text-xs font-bold transition">🔄 Alterar</button>
                <button onClick={() => setModalCreateOpen(true)} className="bg-green-600 px-4 py-2 rounded-lg text-xs font-bold transition">+ Novo</button>
              </div>
            </div>

            {desafioAtivo && (
              <div className="space-y-6">
                <div className="bg-gray-900/80 p-6 rounded-xl border border-gray-700/50">
                  <h3 className="text-blue-400 font-mono text-sm mb-2">{desafioAtivo.titulo}</h3>
                  <p className="text-xl text-gray-100 italic">{desafioAtivo.enunciado}</p>
                </div>
                
                <div className="flex gap-4">
                  <input 
                    type="number" value={respostaUser} onChange={(e) => setRespostaUser(e.target.value)}
                    className="bg-gray-900 border-2 border-gray-700 w-32 py-3 rounded-lg text-center text-xl font-bold"
                  />
                  <button onClick={() => Number(respostaUser) === desafioAtivo.resposta ? alert("Acertou!") : alert("Errou!")} 
                    className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg font-black uppercase tracking-widest">
                    Verificar Solução
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      <ModalDesafio isOpen={isModalCreateOpen} onClose={() => setModalCreateOpen(false)} onSuccess={carregarDados} />
      <ModalFiltro isOpen={isModalFiltroOpen} onClose={() => setModalFiltroOpen(false)} desafiosBase={todosDesafios} onSelectDesafio={(d: Desafio) => setDesafioAtivo(d)} />
    </main>
  );
}