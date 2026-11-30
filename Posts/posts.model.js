export default class Post {
    constructor (id, userId, title, body, replies) {
        this.id = id
        this.userId = userId
        this.title = title
        this.body = body
        this.replies = replies
    }

    static create (userId, title, body) {return new Post (crypto.randomUUID(), userId, title, body, {})}

    reply (userId, body) {
        const replyId = crypto.randomUUID()
        this.replies[replyId] = {
            id: replyId,
            userId: userId,
            body: body
        }
    }
}