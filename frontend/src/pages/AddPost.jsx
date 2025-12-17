// frontend/src/pages/AddPost.jsx
import { useState } from 'react';
import { api } from '../services/api';

export default function AddPost() {
  const [titulo, setTitulo] = useState('');
  const [conteudo, setConteudo] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    await api.post('/posts', { titulo, conteudo });
    alert('Post criado');
  }

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Título" onChange={e => setTitulo(e.target.value)} />
      <textarea placeholder="Conteúdo" onChange={e => setConteudo(e.target.value)} />
      <button>Salvar</button>
    </form>
  );
}
