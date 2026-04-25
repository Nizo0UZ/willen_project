export interface Desafio {
    id: number;
    titulo: string;
    enunciado: string;
    resposta: number;
    dificuldade: 'Fácil' | 'Médio' | 'Difícil';
  }

export interface Usuario {
    id: number;
    nome: string;
    email: string;
    cpf: string;
    password?: string; 
  }

export interface UserLogin {
    onLoginSuccess: (user: Usuario) => void;
  }