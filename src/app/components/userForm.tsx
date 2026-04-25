'use client';
import { useState } from 'react';
import axios, { AxiosError } from 'axios';
import { Usuario } from '../public/interfaces'

interface UserFormProps {
  onLoginSuccess: (user: Usuario) => void;
}

export default function UserForm({ onLoginSuccess }: UserFormProps) {
  const [formData, setFormData] = useState({
    nome: '', email: '', cpf: '', password: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    try {
      const response = await axios.get(`http://localhost:3001/users`);
      const user = response.data.find((u: Usuario) => u.email === formData.email);
      
      if (user && user.password === formData.password) {
        alert(`Bem-vindo de volta, ${user.nome}!`);
        onLoginSuccess(user);
      } else {
        alert("E-mail ou senha incorretos.");
      }
    } catch (error) {
      alert("Erro ao validar usuário.");
      console.log(error);
    }
  };

  const handleRegister = async () => {
    try {
      const res = await axios.post('http://localhost:3001/users', formData);
      alert("Registro concluído!");
      onLoginSuccess(res.data.data);
    } catch (error: unknown) {
        const err = error as AxiosError<{ message?: string }>;
        const errorMessage = err.response?.data?.message || "Erro de conexão";
        alert("Erro ao registrar! " + errorMessage);
    }
  };

  return (
    <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 shadow-2xl max-w-md mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-blue-400">Registre seu usuário</h2>
        <button onClick={async () => {
          const res = await axios.get('http://localhost:3001/users');
          const random = res.data[Math.floor(Math.random() * res.data.length)];
          setFormData({ ...random });
        }} className="text-[10px] bg-gray-700 p-1 rounded border border-gray-500">🪄 Automático</button>
      </div>

      <div className="space-y-4">
        <input name="nome" value={formData.nome} onChange={handleChange} placeholder="Nome" className="w-full bg-gray-900 border border-gray-700 p-2 rounded text-white" />
        <input name="email" value={formData.email} onChange={handleChange} placeholder="E-mail" className="w-full bg-gray-900 border border-gray-700 p-2 rounded text-white" />
        <input name="cpf" value={formData.cpf} onChange={handleChange} placeholder="CPF" className="w-full bg-gray-900 border border-gray-700 p-2 rounded text-white" />
        <input name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Senha" className="w-full bg-gray-900 border border-gray-700 p-2 rounded text-white" />
        
        <div className="flex gap-2 pt-2">
          <button onClick={handleRegister} className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded font-bold transition">Registrar</button>
          <button onClick={handleLogin} className="flex-1 bg-gray-600 hover:bg-gray-500 py-2 rounded font-bold transition">Entrar</button>
        </div>
      </div>
    </div>
  );
}