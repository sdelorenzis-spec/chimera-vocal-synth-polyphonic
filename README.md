# CHIMERA — versione polifonica per la scuola

Questo progetto è un fork di **[CHIMERA](https://github.com/jamesondh/chimera-vocal-synth)** di Jameson Hodge, distribuito con licenza MIT. Il codice originale resta sotto la sua licenza e il suo copyright; questa versione, nel suo insieme, è distribuita con licenza **GNU GPL v3** (vedi *Licenza*).

Pagina pubblicata: https://sdelorenzis-spec.github.io/chimera-vocal-synth-polyphonic/

---

## 🇮🇹 Italiano

### Lingue di sintesi

- **Italiano**: interfaccia e fonetica italiana. Lingua principale di questa versione.
- **Inglese, turco, finlandese**: disponibili dal selettore lingua ereditato dal progetto originale. Per l'inglese è incorporato il dizionario di pronuncia CMUdict.

### Che cosa fa

- 📋 **[Elenco completo delle funzionalità](FUNZIONALITA.md)**
- 🎼 **[Come sceglie gli accordi](ARMONIZZAZIONE.md)**: diagrammi, regole e pesi del motore di armonizzazione

In breve: scelta della voce all'apertura, sequencer a più voci con estensioni reali, sillabe, accompagnamento automatico con proposte da ascoltare e lucchetti, mixer, analisi delle dissonanze, MIDI e JSON, ruoli distinti per alunno e docente.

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

In short: a voice chooser at start-up, a multi-voice sequencer with realistic vocal ranges, syllables, automatic accompaniment with alternatives to listen to and locks, a mixer, dissonance analysis, MIDI and JSON files, and separate student and teacher roles.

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
- **SongDriver** (Zihao Wang, Kejun Zhang, Yuxing Wang e altri, ACM MM 2022, [doi:10.1145/3503161.3548368](https://doi.org/10.1145/3503161.3548368)): l'idea degli accordi di cadenza come riferimento per la frase e quella dell'accompagnamento a pattern. Nessun codice né peso del modello è stato copiato.
- **Nottingham Music Database**, versione curata da Jukedeck (GPL v3): statistiche sugli accordi dei canti popolari.
- **When in Rome**, di Mark Gotham e collaboratori (CC BY-SA 4.0), solo le analisi dei canti OpenScore: statistiche sugli accordi e sui rivolti, rielaborate in tabelle di frequenze. Gotham e altri, TISMIR 6(1), 2023, [doi:10.5334/tismir.165](https://doi.org/10.5334/tismir.165).

**English.**

- **CHIMERA**, by Jameson Hodge: the vocal engine and the original project (MIT).
- **SongDriver** (Zihao Wang and others, ACM MM 2022): the idea of cadence chords as phrase references and of pattern-based accompaniment. No code or model weights were copied.
- **Nottingham Music Database**, Jukedeck's cleaned version (GPL v3): chord statistics from folk tunes.
- **When in Rome**, by Mark Gotham and collaborators (CC BY-SA 4.0), only the OpenScore song analyses: chord and inversion statistics, reworked into frequency tables.

## Licenza / License

**Italiano.** Nel suo insieme questa versione è distribuita con licenza **GNU GPL v3**: vedi [LICENSE](LICENSE). Il codice originale di CHIMERA resta © 2026 Jameson Hodge con licenza MIT: vedi [LICENSE-CHIMERA-MIT](LICENSE-CHIMERA-MIT), che deve essere conservato. Il sorgente del motore di armonizzazione è in [`analisi/motore/`](analisi/motore/), la pronuncia italiana adattata delle voci, la voce SOPRANO, e tutti i parametri ulteriori rispetto alla versione originale di CHIMERA sono sotto licenza MIT © 2026 Simone De Lorenzis

**English.** This version as a whole is distributed under the **GNU GPL v3**: see [LICENSE](LICENSE). The original CHIMERA code remains © 2026 Jameson Hodge under the MIT License: see [LICENSE-CHIMERA-MIT](LICENSE-CHIMERA-MIT), which must be kept. The harmonisation engine source is in [`analisi/motore/`](analisi/motore/). 
The adapted Italian pronunciation of the voices, the SOPRANO voice, and all additional parameters beyond the original version of CHIMERA are licensed under the MIT License © 2026 Simone De Lorenzis
