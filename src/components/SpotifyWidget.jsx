import { useState, useEffect } from 'react';

const SPOTIFY_CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID || '';
const SPOTIFY_CLIENT_SECRET = import.meta.env.VITE_SPOTIFY_CLIENT_SECRET || '';
const SPOTIFY_REFRESH_TOKEN = import.meta.env.VITE_SPOTIFY_REFRESH_TOKEN || '';

async function getAccessToken() {
  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: 'Basic ' + btoa(SPOTIFY_CLIENT_ID + ':' + SPOTIFY_CLIENT_SECRET),
    },
    body: 'grant_type=refresh_token&refresh_token=' + SPOTIFY_REFRESH_TOKEN,
  });
  const data = await res.json();
  return data.access_token;
}

async function getNowPlaying() {
  const token = await getAccessToken();
  const res = await fetch('https://api.spotify.com/v1/me/player/currently-playing', {
    headers: { Authorization: 'Bearer ' + token },
  });
  if (res.status === 204 || res.status > 400) return null;
  const data = await res.json();
  if (!data.is_playing) return null;
  return {
    title: data.item.name,
    artist: data.item.artists.map(a => a.name).join(', '),
    album: data.item.album.name,
    albumArt: data.item.album.images[2]?.url || data.item.album.images[0]?.url,
    url: data.item.external_urls.spotify,
  };
}

async function getRecentlyPlayed() {
  const token = await getAccessToken();
  const res = await fetch('https://api.spotify.com/v1/me/player/recently-played?limit=1', {
    headers: { Authorization: 'Bearer ' + token },
  });
  if (!res.ok) return null;
  const data = await res.json();
  const track = data.items?.[0]?.track;
  if (!track) return null;
  return {
    title: track.name,
    artist: track.artists.map(a => a.name).join(', '),
    album: track.album.name,
    albumArt: track.album.images[2]?.url || track.album.images[0]?.url,
    url: track.external_urls.spotify,
  };
}

function SpotifyWidget() {
  const [track, setTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET || !SPOTIFY_REFRESH_TOKEN) {
      setLoading(false);
      return;
    }

    async function fetchTrack() {
      try {
        const playing = await getNowPlaying();
        if (playing) {
          setTrack(playing);
          setIsPlaying(true);
        } else {
          const recent = await getRecentlyPlayed();
          if (recent) {
            setTrack(recent);
            setIsPlaying(false);
          }
        }
      } catch {
        // Silently fail — widget just won't show
      } finally {
        setLoading(false);
      }
    }

    fetchTrack();
    const interval = setInterval(fetchTrack, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading || !track) return null;

  return (
    <a
      href={track.url}
      target="_blank"
      rel="noopener noreferrer"
      className="sm-spotify-widget"
    >
      {/* Spotify icon */}
      <svg className="sm-spotify-icon" viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>

      {/* Album art */}
      {track.albumArt && (
        <img
          src={track.albumArt}
          alt={track.album}
          className="sm-spotify-album"
        />
      )}

      {/* Track info */}
      <div className="sm-spotify-info">
        <span className="sm-spotify-status">
          {isPlaying ? (
            <>
              <span className="sm-spotify-bars">
                <span /><span /><span />
              </span>
              Now Playing
            </>
          ) : 'Recently Played'}
        </span>
        <span className="sm-spotify-track">{track.title}</span>
        <span className="sm-spotify-artist">{track.artist}</span>
      </div>
    </a>
  );
}

export default SpotifyWidget;
