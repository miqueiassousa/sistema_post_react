const express = require('express')
const router = express.Router()
const postController = require('../controllers/postController')

router.get('/posts', postController.listar)
router.post('/posts', postController.criar)
router.get('/posts/:id', postController.buscarPorId)
router.put('/posts/:id', postController.atualizar)
router.delete('/posts/:id', postController.deletar)

module.exports = router
