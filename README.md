# exemple-node-cron

Dépôt d'exemple de cairnix (T7.2) : une app Node qui écoute sur `$PORT` et planifie une tâche avec `node-cron` dans
son propre process web, plus un `Procfile` qui déclare un process `worker`.

Au build, cairnix signale l'ordonnanceur embarqué : en mode Eco, le process web s'endort sans trafic et la tâche ne
tourne plus. La bonne pratique est un process cron :

    cairnix processes set tache --app <app> --cron "* * * * *" -- node -e "console.log('tâche')"

Le `Procfile` (ligne `worker`) est importé comme process worker à la première release de l'app.

Utilisé par `tests/processes/staging.sh` du dépôt `platform`.
