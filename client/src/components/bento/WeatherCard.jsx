import { useWeather } from '../../hooks/useWeather';

export default function WeatherCard() {
  const { loading, data, error } = useWeather();

  return (
    <section className="bento-card col-span-2 flex flex-col justify-between p-5 lg:col-span-2">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">
          Local Weather
        </h2>
        {data && <span className="text-2xl">{iconEmoji(data.condition)}</span>}
      </div>

      {loading && <p className="mt-4 text-sm text-[var(--color-muted)]">Loading…</p>}

      {error && !loading && (
        <p className="mt-4 text-sm text-red-500">Weather unavailable</p>
      )}

      {data && !loading && (
        <div className="mt-3">
          <p className="text-4xl font-bold">{data.temp}°C</p>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            {data.description} · {data.city}
          </p>
          <p className="mt-2 text-xs text-[var(--color-muted)]">
            Feels {data.feelsLike}°C · Humidity {data.humidity}%
          </p>
        </div>
      )}
    </section>
  );
}

function iconEmoji(condition) {
  const c = (condition || '').toLowerCase();
  if (c.includes('cloud')) return '☁️';
  if (c.includes('rain') || c.includes('drizzle')) return '🌧️';
  if (c.includes('thunder')) return '⛈️';
  if (c.includes('snow')) return '❄️';
  if (c.includes('clear')) return '☀️';
  return '🌤️';
}