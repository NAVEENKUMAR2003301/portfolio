import { Router } from 'express';
import NodeCache from 'node-cache';

const router = Router();
const cache = new NodeCache({ stdTTL: 600 }); // 10 min cache

router.get('/', async (req, res, next) => {
  try {
    const { lat, lon } = req.query;
    if (!lat || !lon) return res.status(400).json({ error: 'lat & lon required' });

    const key = `w:${(+lat).toFixed(2)}:${(+lon).toFixed(2)}`;
    const cached = cache.get(key);
    if (cached) return res.json(cached);

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`;
    const r = await fetch(url);
    if (!r.ok) {
      const text = await r.text();
      throw new Error(`OpenWeather ${r.status}: ${text}`);
    }
    const data = await r.json();

    const payload = {
      temp: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      city: data.name,
      country: data.sys?.country,
      condition: data.weather?.[0]?.main || 'Clear',
      description: data.weather?.[0]?.description || '',
      icon: data.weather?.[0]?.icon || '01d',
      humidity: data.main.humidity,
    };
    cache.set(key, payload);
    res.json(payload);
  } catch (e) { next(e); }
});

export default router;