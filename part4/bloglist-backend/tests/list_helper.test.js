const { test, describe } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')

// Warm-up test.
test('dummy returns one', () => {
  const blogs = []

  const result = listHelper.dummy(blogs)
  assert.strictEqual(result, 1)
})

// All likes in total.
describe('total likes', () => {
  const listWithOneBlog = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
      likes: 5,
      __v: 0
    }
  ]

  const listWithManyBlogs = [
    { title: 'First Blog', author: 'First Author', url: 'http://firstblog.com', likes: 3 },
    { title: 'Second Blog', author: 'Second Author', url: 'http://secondblog.com', likes: 7 },
    { title: 'Third Blog', author: 'Third Author', url: 'http://thirdblog.com', likes: 2 },
  ]

  test('of empty list is zero', () => {
    assert.strictEqual(listHelper.totalLikes([]), 0)
  })

  test('when list has only one blog, equals the likes of that', () => {
    assert.strictEqual(listHelper.totalLikes(listWithOneBlog), 5)
  })

  test('of a bigger list is calculated right', () => {
    assert.strictEqual(listHelper.totalLikes(listWithManyBlogs), 12)
  })
})

// Favouritr blog with the most likes.
describe('favorite blog', () => {
  const listWithManyBlogs = [
    { title: 'First Blog', author: 'First Author', url: 'http://firstblog.com', likes: 3 },
    { title: 'Second Blog', author: 'Second Author', url: 'http://secondblog.com', likes: 7 },
    { title: 'Third Blog', author: 'Third Author', url: 'http://thirdblog.com', likes: 2 },
  ]

  test('of empty list is undefined', () => {
    assert.strictEqual(listHelper.favoriteBlog([]), undefined)
  })

  test('when list has only one blog, equals that blog', () => {
    const blogs = [listWithManyBlogs[0]]
    assert.deepStrictEqual(listHelper.favoriteBlog(blogs), listWithManyBlogs[0])
  })

  test('of a bigger list returns the blog with most likes', () => {
    assert.deepStrictEqual(listHelper.favoriteBlog(listWithManyBlogs), listWithManyBlogs[1])
  })
})

// Author with the most blog posts.
describe('most blogs', () => {
  const listWithManyBlogs = [
    { title: 'First Blog', author: 'First Author', url: 'http://firstblog.com', likes: 3 },
    { title: 'Second Blog', author: 'Second Author', url: 'http://secondblog.com', likes: 7 },
    { title: 'Third Blog', author: 'First Author', url: 'http://thirdblog.com', likes: 2 },
    { title: 'Fourth Blog', author: 'First Author', url: 'http://fourthblog.com', likes: 1 },
    { title: 'Fifth Blog', author: 'Second Author', url: 'http://fifthblog.com', likes: 5 },
  ]

  test('of empty list is undefined', () => {
    assert.strictEqual(listHelper.mostBlogs([]), undefined)
  })

  test('when list has only one blog, that author has 1 blog', () => {
    const blogs = [listWithManyBlogs[0]]
    assert.deepStrictEqual(listHelper.mostBlogs(blogs), { author: 'First Author', blogs: 1 })
  })

  test('of a bigger list returns the author with most blogs', () => {
    assert.deepStrictEqual(listHelper.mostBlogs(listWithManyBlogs), { author: 'First Author', blogs: 3 })
  })
})

// Who racked up the most likes overall.
describe('most likes', () => {
  const listWithManyBlogs = [
    { title: 'First Blog', author: 'First Author', url: 'http://firstblog.com', likes: 3 },
    { title: 'Second Blog', author: 'Second Author', url: 'http://secondblog.com', likes: 7 },
    { title: 'Third Blog', author: 'First Author', url: 'http://thirdblog.com', likes: 2 },
    { title: 'Fourth Blog', author: 'First Author', url: 'http://fourthblog.com', likes: 1 },
    { title: 'Fifth Blog', author: 'Second Author', url: 'http://fifthblog.com', likes: 5 },
  ]

  test('of empty list is undefined', () => {
    assert.strictEqual(listHelper.mostLikes([]), undefined)
  })

  test('when list has only one blog, that author has that many likes', () => {
    const blogs = [listWithManyBlogs[0]]
    assert.deepStrictEqual(listHelper.mostLikes(blogs), { author: 'First Author', likes: 3 })
  })

  test('of a bigger list returns the author with most total likes', () => {
    assert.deepStrictEqual(listHelper.mostLikes(listWithManyBlogs), { author: 'Second Author', likes: 12 })
  })
})
