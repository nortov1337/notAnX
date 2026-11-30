import TokensService from "../../Tokens/tokens.service.js"
import { tokensData } from "../users.service.js"

const tokensService = new TokensService(tokensData)

export default function isAuthorized (req, res, next) {
    const tokenInArray = req.headers.authorization
    const token = tokensService.findByToken(tokenInArray)

    if (!token) {return res.status(401).json({error: "Вы не авторизованы"})}

    req.headers.uid = token.userId

    next()
}