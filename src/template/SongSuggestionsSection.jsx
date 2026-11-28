import { invitation as data } from '../data/invitation.js';

export default function SongSuggestionsSection() {
  return (
    <section className="song-suggestions alignfull" aria-labelledby="song-suggestions-title">
      <span className="song-suggestions-icon" aria-hidden="true">♪</span>
      <h2 id="song-suggestions-title">¿Qué canciones no pueden faltar?</h2>
      <p>¡Ayudame sugiriendo las canciones que no pueden faltar en la fiesta!</p>
      <a className="reference-button" href={data.songSuggestionsUrl}>Sugerir canción</a>
    </section>
  );
}
