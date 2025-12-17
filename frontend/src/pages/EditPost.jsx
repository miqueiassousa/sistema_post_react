import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function EditPost() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [titulo, setTitulo] = useState('')
  const [conteudo, setConteudo] = useState('')
  const [autor, setAutor] = useState('')
  const [mensagem, setMensagem] = useState('')

  useEffect(() => {
    async function carregarPost() {
      const response = await api.get(`/posts/${id}`)
      setTitulo(response.data.titulo)
      setConteudo(response.data.conteudo)
      setAutor(response.data.autor)
    }

    carregarPost()
  }, [id])

  async function handleSubmit(e) {
    e.preventDefault()

    await api.put(`/posts/${id}`, {
      titulo,
      conteudo,
      autor
    })

    setMensagem('Post atualizado com sucesso')

    setTimeout(() => {
      navigate('/')
    }, 1500)
  }

  return (
    <div className="max-w-xl mx-auto bg-white shadow-md rounded-lg p-8">
      
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Editar Post
      </h2>

      {mensagem && (
        <p className="mb-4 text-sm font-medium text-green-600">
          {mensagem}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Título
          </label>
          <input
            type="text"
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
            type="text"
            value={autor}
            onChange={e => setAutor(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-md px-4 py-2
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded-md
                     font-semibold hover:bg-green-700 transition"
        >
          Salvar Alterações
        </button>

      </form>
    </div>
  )
}
