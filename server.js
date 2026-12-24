import express from 'express';
import compression from 'compression';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(compression());
app.use(express.json({ limit: '64kb' }));

const EXPECTED_PASSCODE = (process.env.ACCESS_PASSCODE || '6005').trim();

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'kehua-study-star' });
});

app.post('/api/verify-passcode', (req, res) => {
  const input = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
  if (!input || input.length > 16) {
    return res.status(400).json({ ok: false, message: '请输入有效的4位访问口令' });
  }
  if (input === EXPECTED_PASSCODE) {
    return res.json({
      ok: true,
      student: {
        name: '李嘉英',
        school: '深圳市南山区南外集团科华学校',
        defaultGradeId: 'g5'
      }
    });
  }
  return res.status(401).json({ ok: false, message: '访问口令不正确，请重新输入' });
});

const distDir = path.join(__dirname, 'dist');
app.use(express.static(distDir, { maxAge: '1h', index: false }));

app.get('*', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

const port = Number(process.env.PORT) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.listen(port, host, () => {
  console.log(`科华·智学星学习系统运行于 http://localhost:${port}`);
});
