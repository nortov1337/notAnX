import TokensService from "../Tokens/tokens.service.js"
import Database from "../database.js"
import User from "./users.model.js"
import {collectPayload, collectErrorPayload} from "../Components/Payload.component.js";

const tokensData = Database.init("_db_tokens.json", {})
const tokensService = new TokensService(tokensData)

export default class UsersService {
    constructor (db) {this.db = db}

    getAll() {this.db.log(); return this.db.read()}
    getAllToPublic() {return Object.values(this.db.read()).map(user => User.newConstructor(user).toPublic())}
    getByName (name) {return this.db.findByValue("name", name)}
    getByUserId (userId) {return this.db.data[userId]}
    toPublic (user) {return User.newConstructor(user).toPublic()}

    register (name, password) {
        if (this.getByName(name)) {return collectErrorPayload("SERVICE_USER_REGISTER_ALRDYEXISTS", 409, "Пользователь уже существует")}
        const user = User.create(name, password)
        this.db.write(user, user.id)
        tokensService.create(user.id)

        return collectPayload(200, user)
    }

    login (name, password) {
        const user = this.getByName(name)
        if (user.password !== password) return collectErrorPayload("SERVICE_USER_LOGIN_WRONGPASS", 403, "Данные неверны")
        const userTokens = tokensService.find(user.id)
        tokensService.register(user.id)

        return collectPayload(200, {user, userTokens})
    }

    resetAuth (userId) {return tokensService.reset(userId)}

    delete (userId) {
        this.db.deleteByKey(userId)
        return "Deleted"
    }

    patch (userId, name, password) {
        const user = this.getByUserId(userId)
        const existingUser = this.getByName(name)
        if (existingUser && existingUser.id !== userId) return false

        if (name) user.name = name
        if (password) user.password = password

        this.db.write(user, user.id)
        return user
    }
}

export {tokensData}