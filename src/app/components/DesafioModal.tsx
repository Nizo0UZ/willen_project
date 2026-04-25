'use client';
import axios, { AxiosError } from 'axios';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void; 
  }
  
export default function ModalDesafio({ isOpen, onClose, onSuccess }: ModalProps) {
    if (!isOpen) return null;
  
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      
      const formData = new FormData(e.currentTarget);
      const data = {
        titulo: formData.get('titulo') as string,
        enunciado: formData.get('enunciado') as string,
        resposta: Number(formData.get('resposta')),
        dificuldade: formData.get('dificuldade') as string
      };
  
      try {
        await axios.post('http://localhost:3001/desafio', data);
        alert("Desafio postulado com sucesso!");
        
        onSuccess();
        onClose();   
      } catch (error: unknown) {
        const err = error as AxiosError<{ message?: string }>;
        const errorMessage = err.response?.data?.message || "Erro de conexão";
        alert("Erro ao criar desafio! " + errorMessage);
      }
    };
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 p-8 rounded-xl w-full max-w-md border border-gray-600">
        <h2 className="text-2xl font-bold mb-6 text-green-400">Novo Desafio Matemático</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="titulo" placeholder="Título (Ex: Teorema de X)" className="w-full p-2 bg-gray-900 rounded border border-gray-700" required />
          <textarea name="enunciado" placeholder="Enunciado do problema" className="w-full p-2 bg-gray-900 rounded border border-gray-700 h-24" required />
          <input name="resposta" type="number" placeholder="Resposta Numérica" className="w-full p-2 bg-gray-900 rounded border border-gray-700" required />
          <select name="dificuldade" className="w-full p-2 bg-gray-900 rounded border border-gray-700">
            <option value="Fácil">Fácil</option>
            <option value="Médio">Médio</option>
            <option value="Difícil">Difícil</option>
          </select>
          <div className="flex gap-4 pt-4">
            <button type="button" onClick={onClose} className="flex-1 bg-gray-600 p-2 rounded">Cancelar</button>
            <button type="submit" className="flex-1 bg-green-600 p-2 rounded font-bold">Criar</button>
          </div>
        </form>
      </div>
    </div>
  );
}