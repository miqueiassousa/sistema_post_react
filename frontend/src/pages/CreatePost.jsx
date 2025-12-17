import { useState } from 'react'
import api from '../services/api'

function CreatePost() {
  const [titulo, setTitulo] = useState('')
  const [conteudo, setConteudo] = useState('')
  const [autor, setAutor] = useState('')
  const [mensagem, setMensagem] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    api.post('/posts', {
      titulo,
      conteudo,
      autor
    })
      .then(() => {
        setMensagem('Post criado com sucesso')
        setTitulo('')
        setConteudo('')
        setAutor('')
      })
      .catch(() => {
        setMensagem('Erro ao criar post')
      })
  }

  return (
    <div className="max-w-xl mx-auto bg-white shadow-md rounded-lg p-8">
      
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Criar Post
      </h1>

      {mensagem && (
        <p
          className={`mb-4 text-sm font-medium ${
            mensagem.includes('sucesso')
              ? 'text-green-600'
              : 'text-red-600'
          }`}
        >
          {mensagem}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Título
          </label>
          <input
            value={titulo}
            onChange={e => setTitulo(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-md px-4 py-2
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Conteúdo
          </label>
          <textarea
            value={conteudo}
            onChange={e => setConteudo(e.target.value)}
            required
            rows={5}
            className="w-full border border-gray-300 rounded-md px-4 py-2
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Autor
          </label>
          <input
            value={autor}
            onChange={e => setAutor(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-md px-4 py-2
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-md
                     font-semibold hover:bg-indigo-700 transition"
        >
          Salvar
        </button>

      </form>
    </div>
  )
}

export default CreatePost
