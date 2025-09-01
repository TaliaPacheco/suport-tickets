export function updateStatus({ request, response, database}){
    const { id } = request.params
    const { solution } = request.body

    if (!solution) {
        response.writeHead(400)
        return response.end(JSON.stringify({ error: "Solution is required to close the ticket" }))
    }

    const ticket = database.update("tickets", id, {
        status: "closed", 
        solution,
        closed_at: new Date()
    })

    if (!ticket) {
        response.writeHead(404)
        return response.end(JSON.stringify({ error: "Ticket not found" }))
    }

    response.writeHead(200)
    return response.end(JSON.stringify(ticket))
}