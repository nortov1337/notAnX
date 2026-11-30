import Post from "./posts.model.js"
import { collectPayload, collectErrorPayload } from "../Components/Payload.component.js"

export default class PostsService {
    constructor (db) {
        this.db = db
    }

    getAll() {return this.db.read()}
    getByTitle (title) {return this.db.findByValue("title", title)}
    getByPostId (postId) {
        for (const obj of Object.values(this.db.data)) if (obj[postId]) return collectPayload(200, obj[postId])
        return collectErrorPayload("SERVICE_POSTS_GETBYPOSTID_NOTFOUND", 404, "Not found")
    }
    getByUserId (userId) {return this.db.data[userId]}

    create (userId, title, body) {
        const post = Post.create(userId, title, body)

        const userPosts = this.db.read()[userId] ?? {}

        userPosts[post.id] = post

        this.db.write(userPosts, userId)

        return post
    }

    patch (userId, postId, title, body) {
        const posts = this.db.findByKey(userId)
        const post = posts[postId]
        const existingPost = this.getByTitle(title)?.[postId]

        if (existingPost && existingPost.id !== postId) return false

        if (title) post.title = title
        if (body) post.body = body

        this.db.write(posts, userId)

        return post
    }

    delete (userId, postId) {
        const posts = this.db.findByKey(userId)
        delete posts[postId]
        this.db.write(posts, userId)
        return(posts)
    }
}