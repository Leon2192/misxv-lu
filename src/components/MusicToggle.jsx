import { useRef, useState } from 'react';

export default function MusicToggle() {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  async function toggleMusic() {
    const player = audio.current;
    setFailed(false);

    if (!player.paused) {
      player.pause();
      return;
    }

    try {
      if (player.error) player.load();
      await player.play();
    } catch (error) {
      if (error.name !== 'AbortError') setFailed(true);
    }
  }

  return (
    <div className="music-control">
      <audio
        ref={audio}
        src={`${import.meta.env.BASE_URL}song.mp3`}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => { setPlaying(false); setFailed(true); }}
      />
      <button
        className="music-toggle"
        type="button"
        data-playing={playing}
        aria-label={playing ? 'Pausar música' : '¡Dale play! Reproducir música'}
        onClick={toggleMusic}
      >
        <span className="music-toggle-icon" aria-hidden="true">{playing ? null : '♪'}</span>
        {!playing && <span className="music-toggle-label">¡Dale play!</span>}
      </button>
      {failed && <p className="music-error" role="status">No se pudo reproducir la música.</p>}
    </div>
  );
}
