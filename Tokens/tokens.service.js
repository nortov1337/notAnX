import Token from "./tokens.model.js"

export default class TokensService {
    constructor (db) {
        this.db = db
    }

    create (userId) {
        const tokens = Token.create(userId)
        this.db.write(tokens, tokens.id)
        return tokens
    }

    find (userId) {
        const data = this.db.findByValue("userId", userId)
        return new Token(data.id, data.userId, data.tokens)
    }

    findByToken (token) {
        return Object.values(this.db.data).find(obj => obj["tokens"].includes(token))
    }

    register (userId) {
        const token = this.find(userId)
        token.register()
        this.db.write(token, token.id)

        return token
    }

    reset (userId) {
        const token = this.find(userId)
        token.reset()
        this.db.write(token, token.id)
        return token
    }
}