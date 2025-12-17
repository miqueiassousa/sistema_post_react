const Post = require('../models/Post')

module.exports = {
  async listar(req, res) {
    const posts = await Post.findAll()
    res.json(posts)
  },

  async criar(req, res) {
    const post = await Post.create(req.body)
    res.status(201).json(post)
  },

  async buscarPorId(req, res) {
    const post = await Post.findByPk(req.params.id)
    res.json(post)
  },

async atualizar(req, res) {
  try {
    const { titulo, conteudo, autor } = req.body

    const post = await Post.findByPk(req.params.id)

    if (!post) {
      return res.status(404).json({ erro: 'Post não encontrado' })
    }

    await post.update({
      titulo,
      conteudo,
      autor
    })

    res.json({
      mensagem: 'Post atualizado com sucesso',
      post
    })
  } catch (error) {
    res.status(500).json(error)
  }
}
,

  async deletar(req, res) {
    await Post.destroy({
      where: { id: req.params.id }
    })
    res.sendStatus(204)
  }
}
