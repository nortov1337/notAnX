import fs from "fs"

export default class Database {
    constructor (filename, data) {
        this.filename = filename
        this.data = data
    }

    write (data, key) {
        this.data[key] = data
        fs.writeFileSync(this.filename, JSON.stringify(this.data), "utf8")
    }

    findByValue (fEqual, value) {
        return Object.values(this.data).find(obj => obj[fEqual] === value)
    }

    findByKey (key) {
        return this.data[key]
    }

    deleteByKey (key) {
        delete this.data[key]
        fs.writeFileSync(
            this.filename,
            JSON.stringify(this.data),
            "utf8"
        )
        return true
    }

    read () {return JSON.parse(fs.readFileSync(this.filename, "utf8"))}

    log () {console.log(this.db.data)}

    static init (filename, data) {
        const db = new this(filename, data)

        if (typeof data !== "object") throw new TypeError("DATABASE_ERROR_WRONGTYPE_DATANOTOBJ")
        if (typeof filename !== "string") throw new TypeError("DATABASE_ERROR_WRONGTYPE_FILENAMENOTSTR")

        if (fs.existsSync(filename)) db.data = db.read()
        else fs.writeFileSync(db.filename, JSON.stringify(db.data), "utf8")

        return db
    }

}