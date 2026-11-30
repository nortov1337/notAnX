function collectErrorPayload (error = "Error", status = 500, payload = {}) {
    return {error: error, status: status, payload: payload}
}

function collectPayload (status = 200, payload = {}) {
    return {status: status, payload: payload}
}

function returnPayload (res, status = 200, payload = {}) {
    if (status >= 400) return res.status(status).json({error: payload})

    return res.status(status).json(payload)
}

export {collectErrorPayload, collectPayload, returnPayload}