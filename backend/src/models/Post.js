const { DataTypes } = require('sequelize')
const sequelize = require('../config/db')

const Post = sequelize.define('Post', {
  titulo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  conteudo: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  autor: {
    type: DataTypes.STRING,
    allowNull: false
  }
})

module.exports = Post
