// Exemple cairnix (T7.2) : serveur web sur $PORT qui planifie aussi une tâche dans son propre process avec
// node-cron. En mode Eco, le process web s'endort sans trafic et la tâche ne tourne plus : cairnix le signale au
// build (ordonnanceur embarqué) et recommande un process cron.
const http = require('node:http')
const cron = require('node-cron')

const port = Number(process.env.PORT || 8080)

cron.schedule('* * * * *', () => {
  console.log(`tâche planifiée dans le process web ${new Date().toISOString()}`)
})

http
  .createServer((_req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Bonjour depuis cairnix (Node, ordonnanceur embarqué)\n')
  })
  .listen(port, () => console.log(`écoute sur le port ${port}`))
