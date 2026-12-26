# Come CHIMERA sceglie gli accordi

Questo documento descrive il motore di armonizzazione: le regole, l'ordine in cui agiscono e i **pesi**. I diagrammi sono scritti in Mermaid e GitHub li disegna da solo.

**In due parole.** Per ogni battito il motore dà un punteggio a 48 accordi (12 fondamentali × maggiore, minore, diminuito, settima di dominante). Poi sceglie non l'accordo migliore di ogni battito, ma **il percorso di accordi con la somma più alta** su tutta la frase (algoritmo di Viterbi).

**Come leggere i pesi.** Sono su scala logaritmica e si sommano: +0,7 raddoppia circa la preferenza, −0,7 la dimezza, ±30 o più vale come un obbligo o un divieto. Alcuni sono **imparati** dal repertorio, altri sono **scelti** a orecchio: la tabella lo indica.

📊 **[Mappa 3D dei pesi](docs/mappa-pesi-3d.html)**: colonne da girare e toccare, per vedere da un accordo dove si va di solito. Va scaricata e aperta nel browser.

## 1. Il percorso generale

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 460, "nodeSpacing": 28, "rankSpacing": 34, "padding": 10}}}%%
flowchart TD
  A([Melodia scritta sulla griglia]) --> B[Tonalità<br/>profili di Krumhansl sulle durate<br/>nota finale: peso extra 12%<br/>terza dubbia: vale la prima che si sente]
  B --> C{Ci sono frasi<br/>scelte con Area?}
  C -- sì --> C1[Vale la scelta dell'utente]
  C -- no --> C2[Una frase ogni 4 battute<br/>con il levare; non taglia le note lunghe<br/>chiusure alternate: sospesa, conclusa<br/>l'ultima è sempre conclusa]
  C1 --> D
  C2 --> D{Battito più lento<br/>di 60 al minuto?}
  D -- sì --> D1[Accordi possibili<br/>ogni mezzo battito]
  D -- no --> D2[Accordi possibili<br/>ogni battito]
  D1 --> E
  D2 --> E{La frase somiglia<br/>almeno al 60%<br/>a una precedente?}
  E -- sì, o è la prima --> F1[Verso simile]
  E -- no --> F2[Verso contrastante:<br/>cerca accordi nuovi]
  F1 --> G
  F2 --> G{Una battuta ripete<br/>la precedente?<br/>stesse note, al massimo una diversa}
  G -- sì --> G1[Inciso ripetuto:<br/>l'accordo cambia,<br/>il basso scende per grado]
  G -- no --> H
  G1 --> H[[Due motori di pesi]]
  H --> P1[SEMPLICE<br/>statistiche dei canti popolari<br/>colore 0, novità 0, inciso 0]
  H --> P2[COLORATA<br/>statistiche classiche<br/>colore, novità, inciso, basso]
  P1 --> S[[Per ogni battito: punteggio<br/>dei 48 accordi - diagramma 2]]
  P2 --> S
  S --> V[Algoritmo di Viterbi:<br/>il percorso con la somma più alta]
  V --> K[[Chiusura della frase - diagramma 3]]
  K --> L[[Basso e rivolti - diagramma 4]]
  L --> O([Da 1 a 4 proposte:<br/>ascolta, scegli, fissa con il lucchetto])
```

[Lo stesso diagramma come immagine](docs/1-percorso-generale.png)

## 2. Il punteggio di un accordo

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 460, "nodeSpacing": 28, "rankSpacing": 34, "padding": 10}}}%%
flowchart LR
  subgraph NOTE[Che cosa suona]
    N1["Aderenza alle note<br/>0,8 × quota di battito × log probabilità<br/>×1,5 se la nota attacca sul battito<br/>×0,6 per le altre voci"]
    N2{"Nota sul battito<br/>estranea all'accordo?"}
    N3["scende di grado +0,31<br/>sale di semitono +0,31<br/>sale di tono −0,63<br/>salta −1,27<br/>è l'ultima −2,10<br/><i>nota lunga su battito forte</i>"]
    N2 -- sì --> N3
  end
  subgraph MOTO[Da dove si viene]
    T1["Passaggio dall'accordo prima<br/>log probabilità imparata<br/>tabelle diverse per battito 1, 3, 2-4"]
    T2["Cambio sul battito debole<br/>4/4: +2 · 3/4: 0"]
  end
  subgraph DOM[Dominanti secondarie]
    D1["Prima o ultima della frase: −30"]
    D2{"Risolve sul suo grado?"}
    D3["+ 2 × colore<br/>colore 0 · 0,8 · 1,6<br/>+0,5 se su battito forte"]
    D4["−30"]
    D5["Si ferma: −0,75 a battito"]
    D2 -- sì --> D3
    D2 -- no --> D4
  end
  subgraph FORMA[Forma del canto - solo Colorata]
    F1["Accordo mai sentito,<br/>nel verso contrastante<br/>+1 da dove l'inciso si ripete<br/>−1 prima"]
    F2["Stesso accordo nella<br/>ripetizione dell'inciso: −1"]
    F3["Basso che può scendere<br/>per grado sotto l'inciso: +2"]
  end
  subgraph BLOCCO[Lucchetti]
    B1["Diverso dall'accordo fissato: −60"]
    B2["Cambio accanto a un battito fissato: +4"]
  end
  NOTE --> SOMMA(("SOMMA<br/>dei pesi"))
  MOTO --> SOMMA
  DOM --> SOMMA
  FORMA --> SOMMA
  BLOCCO --> SOMMA
  SOMMA --> VIT[["Viterbi: vince il percorso<br/>con il totale più alto"]]
```

[Lo stesso diagramma come immagine](docs/2-punteggio-di-un-accordo.png)

### Tabella dei pesi

| Regola | Peso | Origine | Semplice | Colorata |
|---|---|---|---|---|
| Aderenza alle note che suonano | 0,8 × quota di battito × log P(nota dato l'accordo) | imparato | sì | sì |
| Nota che attacca sul battito | × 1,5 | scelto | sì | sì |
| Note delle altre voci | × 0,6 | scelto | sì | sì |
| Nota estranea sul battito | vedi sotto | imparato | sì | sì |
| Passaggio da un accordo all'altro | log P(accordo dato il precedente e il battito) | imparato | canti popolari | canti popolari e Lieder |
| Cambio su battito debole, 4/4 | +2 | scelto | sì | sì, tranne nei tempi lenti |
| Dominante secondaria che risolve | +2 × colore (0, 0,8 o 1,6), +0,5 su battito forte | scelto | colore 0 | sì |
| Dominante secondaria che non risolve | −30 | scelto | sì | sì |
| Dominante secondaria a inizio o fine frase | −30 | scelto | sì | sì |
| Dominante secondaria che si ferma | −0,75 a battito | scelto | sì | sì |
| Accordo mai sentito, nel verso contrastante | +1 da dove l'inciso si ripete (o da metà frase), −1 prima | scelto | no | sì |
| Stesso accordo quando l'inciso ritorna | −1 | scelto | no | sì |
| Il basso può scendere per grado sotto l'inciso | +2 | scelto | no | sì |
| Diverso da un accordo fissato 🔒 | −60 | scelto | sì | sì |
| Cambio accanto a un battito fissato | +4 | scelto | sì | sì |

### Le note estranee all'accordo

Una nota estranea sul battito è accettata se si comporta da ritardo o appoggiatura, cioè se poi si muove di grado. I pesi vengono dai canti popolari; il trattino indica un caso mai incontrato (peso 0).

**Note lunghe almeno un battito**

| Come si muove poi | Maggiore: forte | Maggiore: debole | Minore: forte | Minore: debole |
|---|---|---|---|---|
| scende di grado | +0,31 | +0,40 | +0,22 | +0,36 |
| sale di semitono | +0,31 | +0,54 | −0,55 | +0,60 |
| sale di tono | −0,63 | +0,23 | −0,57 | +0,11 |
| salta | −1,27 | −0,75 | −1,71 | −0,02 |
| è l'ultima nota | −2,10 | −0,51 | −2,60 | −0,81 |

**Note più brevi**

| Come si muove poi | Maggiore: forte | Maggiore: debole | Minore: forte | Minore: debole |
|---|---|---|---|---|
| scende di grado | +0,06 | +0,87 | −0,55 | +0,90 |
| sale di semitono | +0,01 | +1,13 | −0,12 | +1,16 |
| sale di tono | −0,75 | +0,70 | −0,46 | +0,46 |
| salta | −0,93 | −0,88 | −0,97 | −0,46 |
| è l'ultima nota | −0,47 | −0,87 | — | −1,16 |

"Forte" indica i battiti 1 e 3 in 4/4 e il battito 1 in 3/4. Una nota legata oltre un battito forte conta come nota forte.

## 3. La chiusura della frase

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 460, "nodeSpacing": 28, "rankSpacing": 34, "padding": 10}}}%%
flowchart TD
  A([Nota d'arrivo della frase]) --> B{In quali accordi<br/>di chiusura sta?}
  B --> I["I · tonica"]
  B --> V["V · dominante"]
  B --> VI["VI · d'inganno"]
  B --> IV["IV · sospesa"]
  B -- in nessuno --> X["Percorso migliore<br/>senza imporre l'arrivo"]
  I --> I1{"Prima dell'arrivo:<br/>V, V7 oppure IV<br/>OBBLIGATORIO"}
  VI --> V1{"Prima dell'arrivo:<br/>V, V7 o V di VI<br/>OBBLIGATORIO"}
  I1 --> C{"La nota sul battito forte<br/>è estranea alla tonica?"}
  V1 --> C
  C -- sì --> C1["La dominante copre<br/>anche il battito forte"]
  C -- no --> C2["La dominante sta<br/>sul battito prima dell'arrivo"]
  C1 --> P
  C2 --> P
  V --> P
  IV --> P["Preferenza secondo la frase"]
  P --> P1["CONCLUSA: tonica +4"]
  P --> P2["SOSPESA: dominante +4"]
  P --> P3["IV o VI: −2"]
  P1 --> Z([Si tengono le due chiusure<br/>con il punteggio più alto])
  P2 --> Z
  P3 --> Z
  X --> Z
```

[Lo stesso diagramma come immagine](docs/3-chiusura-della-frase.png)

## 4. Il basso e i rivolti

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 460, "nodeSpacing": 28, "rankSpacing": 34, "padding": 10}}}%%
flowchart TD
  A([Accordi della frase]) --> B{Inizio, fine<br/>o cadenza?}
  B -- sì --> B1[Stato fondamentale]
  B -- no --> C{Inciso ripetuto<br/>con discesa trovata?}
  C -- sì --> C1["Basso obbligato<br/>es. sol, fa, mi"]
  C -- no --> D["Tutti i rivolti possibili"]
  D --> E{"Quarta e sesta?"}
  E -- "solo I prima della dominante di cadenza" --> F
  E -- "altrove" --> E1[Vietata]
  D --> F["Movimento dal basso prima<br/>semitono o tono: 0<br/>stessa nota: −0,7<br/>terza minore −1,0 · maggiore −1,2<br/>quarta −1,4 · tritono −3,0<br/>oltre la terza maggiore: altri −0,2<br/>oltre la quinta: altri −1,2"]
  F --> G["Accordo fermo<br/>stesso basso +3 · diverso −3"]
  G --> H["Terzo rivolto che non scende per grado: −6<br/>Secondo rivolto di settima raggiunto di salto: −3"]
  H --> I["Quanto è usato quel rivolto<br/>nel repertorio: log della frequenza"]
  I --> L["Stessa successione, stesso rivolto: +1,5<br/>rivolto diverso: −1,5"]
  L --> M["Lontano dal registro centrale:<br/>−0,02 a semitono"]
  M --> Z([Linea di basso con il totale più alto])
  B1 --> Z
  C1 --> Z
  C1 --> R["Voce interna cromatica:<br/>accordo maggiore tenuto tutta la battuta,<br/>la sua terza scende di un tono<br/>→ diventa minore sull'ultimo battito<br/>es. Sol, Solm, Rem: si, si♭, la"]
  R --> Z
```

[Lo stesso diagramma come immagine](docs/4-basso-e-rivolti.png)

## 5. Frasi, contrasto e incisi

- **Somiglianza.** Due frasi si confrontano ogni mezzo battito: conta la quota di note uguali, anche trasportate. Sotto il 60% la frase è *contrastante*.
- **Inciso ripetuto.** Una battuta con almeno tre note ripete la precedente se ha lo stesso ritmo e le stesse altezze, salvo al massimo una nota.
- **Voce interna cromatica.** Se sotto l'inciso un accordo maggiore dura tutta la battuta e la sua terza scende di un tono sull'accordo seguente, sull'ultimo battito l'accordo diventa minore (Sol – Solm – Rem: si, si♭, la).

L'idea del basso discendente e della voce cromatica viene dal tema del finale della Prima sinfonia di Brahms.

## 6. Quanto funziona

Accordi uguali all'originale, battito per battito, su canti popolari **mai visti** durante l'addestramento (statistiche popolari, senza le regole di chiusura). Un accordo diverso dall'originale non è per forza sbagliato.

| Modo e metro | Accordi uguali |
|---|---|
| maggiore, 4/4 | 69% |
| maggiore, 3/4 | 69% |
| minore, 3/4 | 71% |
| minore, 4/4 | 62% (solo 5 sezioni: dato poco affidabile) |

## 7. Limiti

- Una sola tonalità per brano: le modulazioni vere non sono riconosciute.
- Le frasi automatiche durano di solito quattro battute: per frasi diverse va usata la selezione con Area.
- Molti pesi "scelti" sono stati regolati ascoltando due soli temi, l'Inno alla gioia e il finale della Prima di Brahms.

## 8. Dati e licenze

| Dati | Uso | Licenza |
|---|---|---|
| [Nottingham Music Database, versione Jukedeck](https://github.com/jukedeck/nottingham-dataset) | statistiche popolari | GPL v3 |
| [When in Rome](https://github.com/MarkGotham/When-in-Rome), solo i canti OpenScore | statistiche classiche e dei rivolti | CC BY-SA 4.0 |

Le altre analisi di When in Rome, alcune con licenza non commerciale, **non** sono usate. Citazione: Gotham, Micchi, Nápoles López, Sailor, *When in Rome: A Meta-corpus of Functional Harmony*, TISMIR 6(1), 2023, [doi:10.5334/tismir.165](https://doi.org/10.5334/tismir.165).

Codice del motore: [`analisi/motore/`](analisi/motore/).
