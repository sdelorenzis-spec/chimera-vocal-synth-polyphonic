# CHIMERA — versione polifonica per la scuola (C720)

Questo progetto è un fork di **[CHIMERA](https://github.com/jamesondh/chimera-vocal-synth)** di Jameson Hodge, distribuito con licenza MIT. Il codice originale resta sotto la sua licenza e il suo copyright; le modifiche e le aggiunte sono distribuite con la stessa licenza MIT.

Pagina pubblicata: https://sdelorenzis-spec.github.io/chimera-vocal-synth-polyphonic/

---

## 🇮🇹 Italiano

### Lingue di sintesi

- **Italiano**: interfaccia e fonetica italiana. Lingua principale di questa versione.
- **Inglese, turco, finlandese**: disponibili dal selettore lingua ereditato dal progetto originale. Per l'inglese è incorporato il dizionario di pronuncia CMUdict.

### Cosa è stato modificato rispetto all'originale

- **Sequencer**: modalità penna (il secondo clic su una nota selezionata la cancella), area e gomma.
- **Esportazione e apertura**: il brano si esporta in MIDI, il progetto completo in JSON (tutti i parametri), e un progetto JSON si può riaprire.
- **Blocco docente/alunno**: due codici distinti, uno per ciascun ruolo.
  - Con il lucchetto chiuso sono visibili solo le note naturali.
  - L'alunno sbloccato ha "Solo note naturali" e "Faccia".
  - Il docente sbloccato ha anche le modalità Play e Sing.
  - Il metro iniziale non è modificabile dagli alunni.
- **Mixer**: un canale audio per ciascuna voce, vumetri per voce, contatore CPU sempre visibile nella barra superiore.
- **Accompagnamento**: sezioni con nomi di default `sezione-A`, `sezione-B`, `sezione-C`, … rinominabili.
- **Interfaccia**: adattata a schermi piccoli, in particolare al Chromebook Acer C720.

### Analisi delle dissonanze (in preparazione)

Nella cartella `analisi/` c'è un modulo di analisi, separato dall'interfaccia, che individua:
- dissonanze (2ª, 7ª e tritono, in ogni ottava) tra note di voci diverse, in rosso;
- note fuori dalla tonalità, in rosso;
- ribattuti di bordone, con rosso via via più chiaro;
- sospensioni preparate, in arancione pallido;
- quinte e quarte parallele, in arancione.

Il modulo è testato, ma **non è ancora collegato all'interfaccia**. La pagina di test è `analisi/test.html`.

### Avvertenze

- Il blocco con password è un deterrente, non una protezione: il codice contiene l'impronta delle password, quindi chi legge il sorgente può tentare di ricavarle.
- Il file distribuito (`index.html`) è una build compilata. Le modifiche sono state applicate direttamente al bundle e non al sorgente originale: per la manutenzione futura è preferibile ricompilare da sorgente.
- Testato soprattutto su Mac M1. Il comportamento su Chromebook va verificato, in particolare il carico audio con più voci e accompagnamento.

### Limiti noti

- Nessuna modifica di metro dentro il brano: il metro è unico.
- Non ancora implementati: colorazione delle dissonanze nel roll, selettore della tonalità, copia e incolla di sezioni in modalità area, interfaccia delle sezioni più ampia con colori distinti.

---

## 🇬🇧 English

This project is a fork of **[CHIMERA](https://github.com/jamesondh/chimera-vocal-synth)** by Jameson Hodge, distributed under the MIT License. The original code remains under its license and copyright; the modifications and additions are distributed under the same MIT License.

Published page: https://sdelorenzis-spec.github.io/chimera-vocal-synth-polyphonic/

### Synthesis languages

- **Italian**: interface and Italian phonetics. Main language of this version.
- **English, Turkish, Finnish**: available from the language selector inherited from the original project. The English pronunciation dictionary CMUdict is included.

### What has been changed from the original

- **Sequencer**: pen mode (a second click on a selected note deletes it), area and eraser tools.
- **Export and import**: the piece can be exported to MIDI, the full project to JSON (all parameters), and a JSON project can be re-opened.
- **Teacher/student lock**: two distinct codes, one per role.
  - With the lock closed, only natural notes are visible.
  - An unlocked student has "Solo note naturali" (natural notes only) and "Faccia" (face).
  - An unlocked teacher also has Play and Sing modes.
  - Students cannot change the initial meter.
- **Mixer**: one audio channel per voice, per-voice level meters, CPU counter always visible in the top bar.
- **Accompaniment**: sections with default names `sezione-A`, `sezione-B`, `sezione-C`, … that can be renamed.
- **Interface**: adapted for small screens, in particular the Acer C720 Chromebook.

### Dissonance analysis (in preparation)

The `analisi/` folder contains an analysis module, separate from the interface, which detects:
- dissonances (2nd, 7th and tritone, in any octave) between notes of different voices, shown in red;
- notes outside the key, in red;
- repeated bass notes (pedals), with red fading on each repetition;
- prepared suspensions, in pale orange;
- parallel fifths and fourths, in orange.

The module is tested, but **not yet connected to the interface**. The test page is `analisi/test.html`.

### Warnings

- The password lock is a deterrent, not a protection: the code contains a fingerprint of the passwords, so anyone reading the source may try to recover them.
- The distributed file (`index.html`) is a compiled build. Changes were applied directly to the bundle, not to the original source: for future maintenance, rebuilding from source is preferable.
- Tested mainly on Mac M1. Behaviour on Chromebook must be verified, especially audio load with several voices and accompaniment.

### Known limitations

- No meter changes within a piece: the meter is fixed for the whole piece.
- Not yet implemented: dissonance colouring on the roll, key selector, copy and paste of sections in area mode, a larger section interface with distinct colours.

---

## Riconoscimenti / Acknowledgements

**Italiano.** Il modulo di analisi degli accordi per battito (`analisi/analisi-accordi-battito.mjs`) e il generatore dell'accompagnamento per segmenti (`analisi/genera-accompagnamento.mjs`) si ispirano al lavoro di **SongDriver** (Zihao Wang, Kejun Zhang, Yuxing Wang e altri, Zhejiang University, ACM MM 2022): *"SongDriver: Real-time Music Accompaniment Generation without Logical Latency nor Exposure Bias"*, [doi:10.1145/3503161.3548368](https://doi.org/10.1145/3503161.3548368). Da quel lavoro abbiamo ripreso le idee di:
- pesi delle note (note accentate, sincopate e più lunghe della battuta);
- accordi di cadenza e accordi strutturali come riferimento per la frase;
- texture di accompagnamento a pattern.

Non abbiamo copiato codice né pesi del modello di SongDriver. Le regole sulla nota tenuta e sulla dominante prima della chiusura sono nostre, ispirate all'idea di accordo terminale del paper. Il codice di SongDriver è distribuito con licenza MIT (copyright di Zihao Wang): se in futuro ne riutilizzeremo porzioni, andrà mantenuto il relativo avviso di copyright.

**English.** The per-beat chord analysis module (`analisi/analisi-accordi-battito.mjs`) and the segment-based accompaniment generator (`analisi/genera-accompagnamento.mjs`) are inspired by **SongDriver** (Zihao Wang, Kejun Zhang, Yuxing Wang and others, Zhejiang University, ACM MM 2022): *"SongDriver: Real-time Music Accompaniment Generation without Logical Latency nor Exposure Bias"*, [doi:10.1145/3503161.3548368](https://doi.org/10.1145/3503161.3548368). From that work we took the ideas of:
- note weights (accented, syncopated and longer-than-bar notes);
- cadence chords and structural chords as phrase references;
- pattern-based accompaniment textures.

We did not copy SongDriver's code or model weights. The rules for held tonic notes and for the dominant before a phrase ending are our own, inspired by the paper's idea of terminal chords. SongDriver's code is released under the MIT License (copyright Zihao Wang): if we reuse any portion of it in the future, its copyright notice must be kept.

## Licenza / License

MIT. Vedi il file [LICENSE](LICENSE) del progetto originale e l'avviso di copyright di Jameson Hodge, che deve essere mantenuto.
See the [LICENSE](LICENSE) file of the original project and Jameson Hodge's copyright notice, which must be kept.
