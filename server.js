import Fastify from 'fastify'

const server = Fastify()

const lista = []

server.get('/usuarios', () => {
    return 'Olá mundo!'
})

server.get('/personagem', () => {
    return 'Personagemm!'
})

server.post('/personagem', 
    {port: 3000}
)

server.listen(
    {port: 3000}
    
)