export default class Token {
    constructor (id, userId, tokens) {
        this.id = id,
        this.userId = userId,
        this.tokens = tokens
    }

    static create (userId) {
        return new this(crypto.randomUUID(), userId, [])
    }

    register () {
        this.tokens.push(crypto.randomUUID())
        return this.tokens
    }

    reset () {
        this.tokens = []
        return this
    }
}