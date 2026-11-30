export default class User {
    constructor (id, name, password) {
        this.id = id
        this.name = name
        this.password = password
    }

    static newConstructor ({id, name, password}) {
        return new this(id, name, password)
    }

    static create (name, password) {
        return new this(crypto.randomUUID(), name, password)
    }

    update (name, password) {
        this.name = name,
        this.password = password
    }

    toPublic () {
        const { password, ...publicUser } = this
        return publicUser
    }
}