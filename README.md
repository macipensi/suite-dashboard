# suite-dashboard

«Palestra di logica»: la pagina per scegliere tra le suite di web app didattiche di logica per la scuola media
(oggi Logica Lab, Labirinti e Circuiti).

Indirizzo previsto: https://prof-pedrelli.github.io/suite-dashboard/

## Come è fatta
- HTML e JavaScript classici, senza build.
- L'aspetto e i tasselli sono quelli della home del [nucleo](https://github.com/prof-pedrelli/nucleo), caricata da
  `https://prof-pedrelli.github.io/nucleo/v1/` e mai copiata.

| File | Contenuto |
|---|---|
| `index.html` | la pagina |
| `shared/js/apps.js` | l'elenco delle suite |
| `shared/js/elenco.js` | le descrizioni sotto i tasselli |
| `shared/js/suite.js` | nome e chiave dei salvataggi |

## Aggiungere una suite
Una voce in `shared/js/apps.js`, poi il test. I campi sono spiegati all'inizio del file.

## Provare
    node shared/js/apps.test.js

Per vedere la pagina basta aprire `index.html` nel browser: serve la rete, perché il nucleo si carica dal suo indirizzo.
