import { createApp } from './app.js';

const PORT = Number(process.env.PORT ?? 4000);
const app = createApp();

app.listen(PORT, () => {
  console.log(`[ayoum-api] listening on http://localhost:${PORT}`);
});
