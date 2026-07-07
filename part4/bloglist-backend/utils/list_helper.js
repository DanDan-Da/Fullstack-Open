const _ = require('lodash')

const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogs) => {
  return blogs.reduce((sum, blog) => sum + blog.likes, 0)
}

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) {
    return undefined
  }

  return blogs.reduce((favorite, current) => {
    return current.likes > favorite.likes ? current : favorite
  }, blogs[0])
}

const mostBlogs = (blogs) => {
  if (blogs.length === 0) {
    return undefined
  }

  const counts = _.countBy(blogs, 'author')
  const topAuthor = _.maxBy(Object.keys(counts), (author) => counts[author])

  return { author: topAuthor, blogs: counts[topAuthor] }
}

const mostLikes = (blogs) => {
  if (blogs.length === 0) {
    return undefined
  }

  const likesByAuthor = _.mapValues(_.groupBy(blogs, 'author'), (authorBlogs) => _.sumBy(authorBlogs, 'likes'))
  const topAuthor = _.maxBy(Object.keys(likesByAuthor), (author) => likesByAuthor[author])

  return { author: topAuthor, likes: likesByAuthor[topAuthor] }
}

module.exports = { dummy, totalLikes, favoriteBlog, mostBlogs, mostLikes }
