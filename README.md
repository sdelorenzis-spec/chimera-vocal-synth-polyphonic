# CHIMERA — versione polifonica per la scuola

Questo progetto è un fork di **[CHIMERA](https://github.com/jamesondh/chimera-vocal-synth)** di Jameson Hodge, distribuito con licenza MIT. Il codice originale resta sotto la sua licenza e il suo copyright; questa versione, nel suo insieme, è distribuita con licenza **GNU GPL v3** (vedi *Licenza*).

Autore di questa versione / Author of this version: **Simone De Lorenzis**

Pagina pubblicata: https://sdelorenzis-spec.github.io/chimera-vocal-synth-polyphonic/

---

## 🇮🇹 Italiano

### Lingue di sintesi

- **Italiano**: interfaccia e fonetica italiana. Lingua principale di questa versione.
- **Inglese, turco, finlandese**: disponibili dal selettore lingua ereditato dal progetto originale. Per l'inglese è incorporato il dizionario di pronuncia CMUdict.

### Che cosa fa

- 📋 **[Elenco completo delle funzionalità](FUNZIONALITA.md)**
- 🎼 **[Come sceglie gli accordi](ARMONIZZAZIONE.md)**: diagrammi, regole e pesi del motore di armonizzazione

In breve: scelta della voce all'apertura, sequencer a più voci con estensioni reali, sillabe, accompagnamento automatico con proposte da ascoltare e lucchetti, mixer, analisi delle dissonanze, MIDI, JSON e apertura di spartiti MusicXML, ruoli distinti per alunno e docente.

### Avvertenze

- Il blocco con password è un deterrente, non una protezione: il codice contiene l'impronta delle password, quindi chi legge il sorgente può tentare di ricavarle.
- Il file distribuito (`index.html`) è una build compilata. Le modifiche sono state applicate direttamente al bundle e non al sorgente originale: per la manutenzione futura è preferibile ricompilare da sorgente.
- Il comportamento sui Chromebook varia da modello a modello: le voci sono preparate prima di suonare e il carico si adatta al computer, per ridurre attese e interruzioni.

### Limiti noti

- Nessuna modifica di metro dentro il brano: il metro è unico.
- Una sola tonalità per brano: le modulazioni non sono riconosciute.

---

## 🇬🇧 English

This project is a fork of **[CHIMERA](https://github.com/jamesondh/chimera-vocal-synth)** by Jameson Hodge, distributed under the MIT License. The original code remains under its license and copyright; this version as a whole is distributed under the **GNU GPL v3** (see *License*).

Published page: https://sdelorenzis-spec.github.io/chimera-vocal-synth-polyphonic/

### Synthesis languages

- **Italian**: interface and Italian phonetics. Main language of this version.
- **English, Turkish, Finnish**: available from the language selector inherited from the original project. The English pronunciation dictionary CMUdict is included.

### What it does

- 📋 [Full feature list](FUNZIONALITA.md) (in Italian)
- 🎼 [How chords are chosen](ARMONIZZAZIONE.md) (in Italian): flowcharts, rules and weights

In short: a voice chooser at start-up, a multi-voice sequencer with realistic vocal ranges, syllables, automatic accompaniment with alternatives to listen to and locks, a mixer, dissonance analysis, MIDI and JSON files, MusicXML score import, and separate student and teacher roles.

### Warnings

- The password lock is a deterrent, not a protection: the code contains a fingerprint of the passwords, so anyone reading the source may try to recover them.
- The distributed file (`index.html`) is a compiled build. Changes were applied directly to the bundle, not to the original source: for future maintenance, rebuilding from source is preferable.
- Behaviour on Chromebooks varies by model: voices are prepared before playback and the workload adapts to the computer, to reduce waiting and interruptions.

### Known limitations

- No meter changes within a piece: the meter is fixed for the whole piece.
- One key per piece: modulations are not detected.

---

## Riconoscimenti / Acknowledgements

**Italiano.**

- **CHIMERA**, di Jameson Hodge: il motore vocale e il progetto originale (MIT).
- **SongDriver** (Zihao Wang, Kejun Zhang, Yuxing Wang e altri, ACM MM 2022, [doi:10.1145/3503161.3548368](https://doi.org/10.1145/3503161.3548368)): letto durante lo sviluppo. Una versione precedente ne riprendeva il criterio per dare più peso ad alcune note della melodia; il motore attuale non lo usa più. Nessun codice né peso del modello è stato copiato.
- **VocalSet**, di Julia Wilkins, Prem Seetharaman, Alison Wahl e Bryan Pardo (ISMIR 2018, CC BY 4.0, [doi:10.5281/zenodo.1442513](https://doi.org/10.5281/zenodo.1442513)): dieci scale di una cantante sono servite da riferimento per il timbro *Soprano*. Ne sono state misurate le armoniche e il vibrato; nessuna registrazione è contenuta nel programma.
- **Nottingham Music Database**, versione curata da Jukedeck (GPL v3): statistiche sugli accordi dei canti popolari.
- **When in Rome**, di Mark Gotham e collaboratori (CC BY-SA 4.0), solo le analisi dei canti OpenScore: statistiche sugli accordi e sui rivolti, rielaborate in tabelle di frequenze. Gotham e altri, TISMIR 6(1), 2023, [doi:10.5334/tismir.165](https://doi.org/10.5334/tismir.165).

**English.**

- **CHIMERA**, by Jameson Hodge: the vocal engine and the original project (MIT).
- **SongDriver** (Zihao Wang and others, ACM MM 2022): read during development. An earlier version borrowed its criterion for giving more weight to certain melody notes; the current engine no longer uses it. No code or model weights were copied.
- **VocalSet**, by Julia Wilkins, Prem Seetharaman, Alison Wahl and Bryan Pardo (ISMIR 2018, CC BY 4.0, [doi:10.5281/zenodo.1442513](https://doi.org/10.5281/zenodo.1442513)): ten scales by one singer were the reference for the *Soprano* timbre. Their harmonics and vibrato were measured; no recording is included in the program.
- **Nottingham Music Database**, Jukedeck's cleaned version (GPL v3): chord statistics from folk tunes.
- **When in Rome**, by Mark Gotham and collaborators (CC BY-SA 4.0), only the OpenScore song analyses: chord and inversion statistics, reworked into frequency tables.

## Licenza / License

**Italiano.** Nel suo insieme questa versione è distribuita con licenza **GNU GPL v3**, senza alcuna garanzia: vedi [LICENSE](LICENSE). Il codice originale di CHIMERA resta © 2026 Jameson Hodge con licenza MIT: vedi [LICENSE-CHIMERA-MIT](LICENSE-CHIMERA-MIT), che deve essere conservato. Il codice del motore di armonizzazione in [`analisi/motore/`](analisi/motore/), la pronuncia italiana adattata delle voci, la voce *Soprano* e le altre modifiche e aggiunte rispetto alla versione originale di CHIMERA sono © 2026 Simone De Lorenzis e, prese separatamente, sono disponibili anche con licenza MIT: vedi [LICENSE-DE-LORENZIS-MIT](LICENSE-DE-LORENZIS-MIT). Fa eccezione `modello.json`, anche nella copia contenuta in `index.html`: le sue statistiche sono ricavate dal Nottingham Music Database (GPL v3) e da When in Rome (CC BY-SA 4.0), e resta sotto GNU GPL v3. I componenti di terze parti mantengono le proprie licenze.

**English.** This version as a whole is distributed under the **GNU GPL v3**, without any warranty: see [LICENSE](LICENSE). The original CHIMERA code remains © 2026 Jameson Hodge under the MIT License: see [LICENSE-CHIMERA-MIT](LICENSE-CHIMERA-MIT), which must be kept. The harmonisation engine code in [`analisi/motore/`](analisi/motore/), the adapted Italian pronunciation of the voices, the *Soprano* voice and the other modifications and additions to the original version of CHIMERA are © 2026 Simone De Lorenzis and, taken separately, are also available under the MIT License: see [LICENSE-DE-LORENZIS-MIT](LICENSE-DE-LORENZIS-MIT). The exception is `modello.json`, including the copy inside `index.html`: its statistics are derived from the Nottingham Music Database (GPL v3) and When in Rome (CC BY-SA 4.0), and it remains under the GNU GPL v3. Third-party components keep their own licenses.
