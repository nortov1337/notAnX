import Express from "express";
import UsersRouter from "./Users/users.contoller.js";
import PostsRouter from "./Posts/posts.controller.js";

const PORT = 5000

let usersData

try {

const app = Express()
function returnError (res, error = "Error", status = 500) {res.status(status).json({error: error})}

app.use(Express.json())

app.use("/api/users", UsersRouter)
app.use("/api/posts", PostsRouter)

app.use((req, res) => returnError(res, "Not found", 404))
app.use((err, req, res, next) => {
    if (res.headersSent) return next(err)

    const status = err.status ?? err.statusCode ?? 500

    switch (status) {
        case 400:
            return returnError(res, "Bad request", 400)
        case 403:
            return returnError(res, "Access denied", 403)
        case 500:
            console.error(err)
            return returnError(res, "Internal server error", 500)
        default:
            return next(err)
    }
})

if (app.listen(PORT)) {
    console.log(`Server started at ${PORT}`)
} else {
    console.log("Server didn't stated :(")
}

} catch (error) {
    console.error(error.message)
}

export {usersData}