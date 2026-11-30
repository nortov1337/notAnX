import { Router } from "express";
import PostsService from "./posts.service.js";
import Database from "../database.js";
import isAuthorized from "../Users/users.middleware/isAuthorized.js";
import { returnPayload } from "../Components/Payload.component.js";

const router = Router()
const postsService = new PostsService(Database.init("_db_posts.json", {}))

router.get("/", (req, res) => res.json(postsService.getAll()))
router.get("/:id", (req, res) => {
    const result = postsService.getByPostId(req.params.id)
    returnPayload(res, result.status, result.payload)
})
router.post("/", isAuthorized, (req, res) => res.json(postsService.create(req.headers.uid, req.body.title, req.body.body)))
router.patch("/:id", isAuthorized, (req, res) => res.json(postsService.patch(req.headers.uid, req.params.id, req.body.title, req.body.body)))
router.delete("/:id", isAuthorized, (req, res) => res.json(postsService.delete(req.headers.uid, req.params.id)))
router.post("/:id", isAuthorized, (req, res) => {})


export default router