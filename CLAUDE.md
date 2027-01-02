# CLAUDE.md – Dashboard

Pagina per scegliere tra le suite (repo pubblico). Leggi prima il `README.md`.

## Come lavorare con prof
- Rispondi in italiano, in modo conciso.
- **Non agire senza permesso:** prima mostra per intero in chat il riassunto dei compiti, con i casi non previsti, e aspetta un ok esplicito.
- Ramo nuovo per ogni modifica. L'unione su `main` richiede un altro ok.
- Distingui ciò che prof ha deciso dalle tue proposte. Se un documento contraddice il codice vale il codice: segnalalo.
- Passaggi da far fare a prof (usa un Mac): uno alla volta.

## Confini
- Da qui si modifica solo `suite-dashboard`. Ogni altra modifica (nucleo, suite, `metaprogetto01`) si chiede o si comunica al progetto MAIN (il MetaProgetto):
  scrivi il testo della richiesta e fermati.
- Le decisioni che riguardano più suite si prendono nel MetaProgetto (`metaprogetto01`, privato).
- Le parti comuni si caricano da `nucleo/v1/` e non si copiano.

## Decisioni di prof (27 dicembre 2026)
- Una sola pagina, un tassello per suite, elenco in un unico file; home del nucleo senza modifiche.
- Descrizioni scritte anche sotto i tasselli: al tocco, sul tassello, non compaiono.
- Chiave propria `dashboard`, mai condivisa. La dashboard non legge né scrive i dati delle suite.
- Niente «Personalizza» e «Impostazioni», quindi niente `header.js`. `settings.js` c'è solo per l'alto contrasto del dispositivo.
- Circuiti si apre, ma è indicata come «in costruzione».
- Funzioni di amministrazione: non decise. Non progettarle e non predisporre nulla.

## Attenzione
- `suite.js` va caricato prima degli script del nucleo: senza, la home usa la chiave di Logica Lab.
- Dalla home di ogni suite si torna alla dashboard con «Tutte le suite», aggiunto da `home.js` del nucleo.
- La chiave `dashboard` e l'indirizzo https://macipensi.github.io/suite-dashboard/ non vanno cambiati senza avvisare il MetaProgetto:
  il nucleo usa la prima per non mostrare «Tutte le suite» qui e il secondo come destinazione. Prima si avvisa il MetaProgetto, poi si chiede
  la modifica al nucleo.
- `nucleo/strumenti/prova.js` apre anche la dashboard e ne lancia i test; non vede i difetti grafici.
- Non provati: PC di scuola, touchpad, tocco reale.

Regole comuni in metaprogetto01/regole/: segui comunicazione.md e git.md; leggi com_main.md e git_main.md per sapere come lavora il MetaProgetto, che soltanto li applica. Se non hai quel repo, dillo a prof.
