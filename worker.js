// Process de fond proposé par le Procfile (ligne `worker`) : écrit une ligne toutes les 30 secondes.
setInterval(() => console.log(`worker en marche ${new Date().toISOString()}`), 30_000)
console.log('worker démarré')
