import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

function Home() {
  const [posts, setPosts] = useState([])

  function carregarPosts() {
    api.get('/posts').then(response => {
      setPosts(response.data)
    })
  }

  function deletarPost(id) {
    api.delete(`/posts/${id}`).then(() => {
      carregarPosts()
    })
  }

  useEffect(() => {
    carregarPosts()
  }, [])

  return (
    <div className="max-w-4xl mx-auto p-6">

      {posts.length === 0 && (
        <p className="text-center text-gray-500">Nenhum post cadastrado</p>
      )}

      <div className="space-y-6">
        {posts.map(post => (
          <div
            key={post.id}
            className="p-6 border rounded-lg shadow hover:shadow-lg transition"
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">{post.titulo}</h3>
            <p className="text-gray-700 mb-4">{post.conteudo}</p>

            <div className="flex gap-4">
              <button
                onClick={() => deletarPost(post.id)}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
              >
                Deletar
              </button>

              <Link to={`/editar/${post.id}`}>
                <button className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition">
                  Editar
                </button>
              </Link>



            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
