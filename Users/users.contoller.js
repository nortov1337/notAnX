import { json, Router } from "express";
import UsersService from "./users.service.js";
import Database from "../database.js";
import isAuthorized from "./users.middleware/isAuthorized.js";
import {returnPayload} from "../Components/Payload.component.js";

const usersData = Database.init("_db_users.json", {})

const router = Router()
const usersService = new UsersService(usersData)

router.get("/", (req, res) => {
    const users = usersService.getAllToPublic()
    res.json(users)
});

router.get("/me", isAuthorized, (req, res) => {
    const result = usersService.toPublic(usersService.getByUserId(req.headers.uid))
    res.json(result)
})
router.patch("/me", isAuthorized, (req, res) => {res.json(usersService.patch(req.headers.uid, req.body.name, req.body.password))})
router.delete("/me", isAuthorized, (req, res) => {res.json(usersService.delete(req.headers.uid))})
router.delete("/me/auth", isAuthorized, (req, res) => {res.json(usersService.resetAuth(req.headers.uid))})

router.post("/register", (req, res) => {
    const result = usersService.register(req.body.name, req.body.password)
    return returnPayload(res, result.status, result.payload)
})

router.post("/login", (req, res) => {
    const result = usersService.login(req.body.name, req.body.password)
    return returnPayload(res, result.status, result.payload)
})

export default router