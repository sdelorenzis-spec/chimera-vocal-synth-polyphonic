# Elenco delle funzionalità

CHIMERA, versione polifonica per la scuola: si scrive una melodia su una griglia, si aggiungono le parole e una voce sintetica la canta, con un accompagnamento trovato dal programma. Funziona nel browser, senza installare nulla e senza account.

## Chi può fare che cosa

| | Alunno | Alunno, lucchetto aperto | Docente, lucchetto aperto |
|---|---|---|---|
| Numero massimo di voci | 1 | 3 | 12 |
| Righe della griglia | estensione reale della voce | da Do2 a Do6 | da Do2 a Do6 |
| Diesis e bemolli | no | sì | sì |
| Cambio di metro | no | sì | sì |
| Nomi degli accordi, da leggere e scrivere | no | sì | sì |
| Impostazioni dell'armonia | no | sì | sì |
| Ripetizione in loop | no | sì | sì |
| Modalità Play e Sing | no | no | sì |

## All'apertura

- Una maschera chiede **con quale voce cantare**: Bambino, Donna o Uomo.
- Dalla stessa maschera si può **aprire un file** (JSON, MIDI o spartito MusicXML) o sbloccare la **modalità docente**: in entrambi i casi la domanda sparisce.
- Si comincia **sempre da una pagina vuota**. Se la pagina è stata chiusa per sbaglio, l'ultimo brano si può recuperare dalla stessa maschera.

## Voci

- Tre timbri: Uomo, Donna, Bambino.
- Estensioni dell'alunno: Bambino e Donna Sol3 – Fa5, Uomo Sol2 – Fa4 (Do4 = do centrale).
- Per l'alunno, cambiando registro tutta la voce si sposta di un'ottava; gli accordi non cambiano.
- Note "fantasma": le altre voci si vedono in trasparenza.
- Vista **Tutte le voci**, con il lucchetto aperto: tutte le voci insieme, da Do2 a Do6, a colori pieni. Toccando una nota si passa alla sua voce. Per il docente è la vista di partenza.
- **Zoom verticale** (↕ − e ↕ +), con il lucchetto aperto: righe più alte. Si sale e si scende con la rotella o trascinando i nomi delle note; le note fuori vista lasciano un filo di colore sul bordo.
- Con il lucchetto chiuso si ascolta solo la voce scelta, anche se il file ne contiene altre.
- Mixer: volume, muto, solo, timbro e indicatore di livello per ogni voce.
- Timbri: *Uomo*, *Donna*, *Soprano*, *Bambino*. **Soprano** è una voce lirica leggera, regolata sulle misure di una cantante vera: salendo crescono insieme fiato e squillo, e dal Do5 le vocali strette si aprono. Ha un vibrato e una naturalezza propri, che valgono finché il docente non accende i suoi. Si sceglie dal Mixer; con *Play*, *Sing* e la *Faccia* suona in modo diverso, più vicino a *Donna*.
- **Naturalezza** (solo docente, pannello Voce), spenta all'inizio, con quattro cursori:
  - *Fiato*: la frase cresce e si spegne, le note lunghe si gonfiano e calano.
  - *Intonazione*: l'attacco raggiunge la nota da poco sotto, con minime differenze fra le note.
  - *Attacchi*: ogni voce anticipa o ritarda di pochi millesimi, in modo diverso dalle altre.
  - *Vibrato libero*: ogni voce ha velocità, partenza e ampiezza un po' diverse, così i vibrati non oscillano in sincrono.
  - Il risultato è uguale a ogni ascolto e si salva con il progetto.
- **Posizione delle voci** (solo docente, pannello Mixer): un cerchietto per voce, da trascinare verso destra o sinistra e più vicino o più lontano; anche l'accompagnamento si può spostare. *A coro* apre le voci da sinistra a destra, *Al centro* le riunisce; doppio clic su un cerchietto per rimetterlo al centro. L'alunno con il lucchetto chiuso ascolta la sua voce sempre al centro.
- **Riverbero delle voci** (solo docente, pannello Mixer), spento all'inizio: *Stanza*, *Sala* o *Chiesa*, con quantità, durata e timbro regolabili. Le voci lontane ne prendono di più. Sui computer lenti la coda è al massimo di 2 secondi.
- **Curva del vibrato** (solo docente, pannello Voce): dopo quanto comincia, in quanto tempo raggiunge l'ampiezza, da che velocità parte e in quanto tempo si stabilizza. Si salva con il progetto.

## Scrivere la melodia

- **Penna**: clic per creare, trascinare per spostare; la fascia scura a destra della nota la allunga o la accorcia.
- **Calamita**: trascinando in su o in giù la nota resta ferma nel tempo; si sposta di lato solo se ci si allontana in modo deciso. Una nota non scavalca mai la vicina: si ferma contro. Per portarla oltre si usa taglia e incolla, e la sillaba la segue.
- **Area**: sceglie più note insieme. **Gomma** o clic destro: cancella.
- **Una nota alla volta per voce**: toccando un'altra altezza nello stesso momento la nota si sposta, non se ne aggiunge una. Allungando una nota, la successiva si accorcia.
- **Copia, taglia e incolla**, anche fra voci diverse, con anteprima del punto di arrivo. La barra dei comandi sparisce appena la scelta è fatta.
- Griglia da 1/4 a 1/32, zoom, annulla.
- Metri: 2/4, 3/4, 4/4, 3/8, 6/8. In 3/8 e 6/8 la griglia segna i **movimenti da tre crome** e la penna ha la semiminima puntata al posto di quella semplice.
- Avviso e correzione per i vecchi progetti con note sovrapposte.

## Parole

- Il testo si divide in sillabe e si associa alle note con un pulsante o con Invio.
- **Il riquadro mostra il testo delle note scelte**: una nota, la sua sillaba; un gruppo, il testo dalla prima all'ultima; nessuna, tutta la voce. Correggendo cambiano solo quelle note. Un testo non ancora associato è segnalato in giallo; Esc lo lascia perdere.
- Le sillabe che avanzano restano in attesa delle note successive.
- **Melisma**: una nota inserita fra due già cantate prolunga la sillaba precedente e mostra "–". Nel testo si scrive `_` (*glo_-ria*).
- Cancellando una nota sparisce solo la sua sillaba; riscrivendola nello stesso punto la riprende.
- **Testo ←** e **Testo →**: spostano le sillabe di un posto, dalla nota scelta in poi.
- Spazio e trattino separano le sillabe; il segno `+` ne unisce più d'una sotto la stessa nota.
- **Vocali aperte e chiuse**: in italiano "e" e "o" sono scelte da sole sulla parola intera, con regole ed eccezioni (*bèllo*, *cuòre*, ma *sera*, *sole*). Per questo le sillabe di una parola vanno unite dal trattino (*bel-la*), non separate da uno spazio. Per decidere a mano si scrive l'accento: *è, ò* aperte; *é, ó* chiuse.
- **S fra due vocali**: *sonora* in italiano (*rosa*, *tesoro*), *dolce*, cioè sorda e morbida, in latino (*miserere*) e nelle parole composte (*stasera*). Il latino è riconosciuto dal testo. Per cambiarla a mano: scegliere la nota e premere *S dolce* / *S sonora*.
- **Doppie**: *fac-cia* e *fa-ccia* suonano allo stesso modo, con la consonante trattenuta prima della vocale; la divisione proposta è quella ortografica.
- **Note veloci**: le consonanti si accorciano in proporzione alla nota, così le vocali restano chiare.
- Conteggio di sillabe e note.
- Sintesi in italiano; inglese, turco e finlandese sono ereditati dal progetto originale.

## Accompagnamento automatico

- Accordi trovati dalla melodia, frase per frase: vedi [come funziona](ARMONIZZAZIONE.md).
- Su un gruppo di note scelte: **da una a quattro proposte** da ascoltare, e la scelta fra frase *sospesa* e *conclusa*.
- **Lucchetto** 🔒: fissa l'accompagnamento, da un solo battito fino a tutto il brano. Se poi la melodia cambia, il resto si adatta.
- Le scelte seguono le note quando si spostano; i lucchetti restano al loro posto.
- Diversi strumenti, con volume, filtro, morbidezza e riverbero.
- **Come suona**: arpeggi in tre direzioni, basso albertino, accordi tenuti o ribattuti, basso e accordo. Ritmo da minime a semicrome; dove hanno effetto, anche estensione, ottava e numero di voci. Vale per tutto il brano o solo per le note scelte, e si può cambiare durante l'ascolto.
- In **3/8 e 6/8** il disegno riparte a ogni movimento di tre crome; il ritmo va da semiminime puntate a semicrome.
- Pausa iniziale dell'accompagnamento.

## Ascolto

- Play e Stop anche con la barra spaziatrice; partenza da qualunque punto toccando il righello.
- Ascolto di un solo tratto. Tempo da 30 a 240 semiminime al minuto, in tutti i metri.
- **Partenza rapida**: voci e accompagnamento si preparano mentre si scrive. Se cambia una nota si ricalcola solo la frase che la contiene.
- I **brani lunghi** si preparano man mano durante l'ascolto.

## Analisi

- Dissonanze evidenziate in rosso; nella versione sbloccata anche quinte e quarte parallele e sospensioni.

## File

- MIDI: importazione a più voci ed esportazione. Si aprono sempre tutte le voci e si parte da quella che entra per prima. Il timbro, Uomo o Donna, è scelto dal registro di ogni voce; il metro è letto dal file, se è uno solo.
- **Spartiti MusicXML** (`.mxl`, `.musicxml`), per esempio da MuseScore, Sibelius o CPDL: si aprono con voci, parole, trattini e melismi.
  - Ritornelli, prima e seconda volta, *da capo al Fine* e strofe scritte sotto un ritornello sono disposti per esteso.
  - I valori lunghi della musica antica (minime e brevi) sono dimezzati.
  - Due vocali unite sulla stessa nota (*tri‿o*) restano insieme se si cantano in una sillaba; altrimenti la nota si divide (*lo‿è*).
  - Limiti: un solo metro per brano; le strofe senza ritornello scritto non sono inserite, tranne la prima; niente abbellimenti; se c'è una parte cantata, quelle senza parole (pianoforte) restano fuori. Quando capita, un avviso lo dice.
- JSON: salvataggio e riapertura del progetto completo.

## Adattamento al computer

Il programma guarda il numero di core, la memoria (se il browser la dichiara) e la velocità misurata, e sceglie una di tre classi. La classe si legge passando il mouse sulla scritta CPU, dopo il primo ascolto.

| | Leggero | Medio | Veloce |
|---|---|---|---|
| Quando | fino a 2 core o 2 GB, oppure molto lento | fino a 4 core o 4 GB, oppure lento; **tutti gli altri Chromebook** | gli altri computer |
| Voci calcolate insieme | 1 | 2 | da 3 a 4 |
| Preparazione in anticipo | primi 20 secondi | primo minuto | tutto il brano, entro la memoria prevista |
| Qualità dell'audio | 32 kHz | 32 kHz | 48 kHz; voci a 32 kHz se sono troppe per il computer |

- Il momento della partenza dipende dalla velocità misurata, non dalla classe: un computer lento aspetta un po' di più.
- Voci, accordi e accompagnamento sono calcolati fuori dalla pagina, che così non si blocca.
- Quando c'è silenzio il motore audio si ferma.

## Limiti noti

- Un solo metro e una sola tonalità per brano.
- Il blocco con codice è un deterrente, non una protezione.
