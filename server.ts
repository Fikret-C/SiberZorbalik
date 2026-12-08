import crypto from 'crypto';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
}

interface GitHubSession {
  accessToken: string;
  user: GitHubUser;
  createdAt: number;
}

const sessions = new Map<string, GitHubSession>();
const oauthStates = new Map<string, number>();

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!cookieHeader) return cookies;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      cookies[key] = decodeURIComponent(val);
    }
  }
  return cookies;
}

function getBaseUrl(): string {
  const raw = process.env.APP_URL?.trim();
  if (raw && raw !== 'MY_APP_URL') {
    return raw.replace(/\/+$/, '');
  }
  return 'http://localhost:3000';
}

function getSessionFromRequest(req: express.Request): { sessionId: string; session: GitHubSession } | null {
  const cookies = parseCookies(req.headers.cookie);
  const sid = cookies['gh_session'];
  if (!sid) return null;
  const session = sessions.get(sid);
  if (!session) return null;
  return { sessionId: sid, session };
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '5mb' }));

  app.get('/api/auth/github/status', (req, res) => {
    const clientId = process.env.GITHUB_CLIENT_ID?.trim();
    const clientSecret = process.env.GITHUB_CLIENT_SECRET?.trim();
    const configured = Boolean(clientId && clientSecret);
    const active = getSessionFromRequest(req);
    const baseUrl = getBaseUrl();

    res.json({
      configured,
      authenticated: Boolean(active),
      user: active?.session.user ?? null,
      callbackUrl: `${baseUrl}/auth/callback`
    });
  });

  app.get('/api/auth/github/url', (_req, res) => {
    const clientId = process.env.GITHUB_CLIENT_ID?.trim();
    const clientSecret = process.env.GITHUB_CLIENT_SECRET?.trim();
    if (!clientId || !clientSecret) {
      res.status(400).json({
        error: 'GitHub OAuth kimlik bilgileri (GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET) yapılandırılmamış.'
      });
      return;
    }

    const state = crypto.randomBytes(16).toString('hex');
    oauthStates.set(state, Date.now());

    const redirectUri = `${getBaseUrl()}/auth/callback`;
    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      scope: 'repo',
      state
    });

    res.json({
      url: `https://github.com/login/oauth/authorize?${params.toString()}`
    });
  });

  const handleGitHubCallback: express.RequestHandler = async (req, res) => {
    const code = typeof req.query.code === 'string' ? req.query.code : '';
    const state = typeof req.query.state === 'string' ? req.query.state : '';

    if (!code || !state || !oauthStates.has(state)) {
      res.status(400).send(`
        <html>
          <body style="font-family: system-ui, sans-serif; padding: 24px;">
            <p>GitHub yetkilendirmesi tamamlanamadı. Lütfen pencereyi kapatıp tekrar deneyin.</p>
          </body>
        </html>
      `);
      return;
    }
    oauthStates.delete(state);

    const clientId = process.env.GITHUB_CLIENT_ID?.trim() || '';
    const clientSecret = process.env.GITHUB_CLIENT_SECRET?.trim() || '';
    const redirectUri = `${getBaseUrl()}/auth/callback`;

    try {
      const tokenResp = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          client_id: clientId,
          client_secret: clientSecret,
          code,
          redirect_uri: redirectUri
        })
      });

      const tokenData = (await tokenResp.json()) as { access_token?: string; error?: string };
      if (!tokenData.access_token) {
        throw new Error(tokenData.error || 'Token alınamadı');
      }

      const userResp = await fetch('https://api.github.com/user', {
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`,
          Accept: 'application/vnd.github+json',
          'User-Agent': 'ExcelLab-App'
        }
      });

      if (!userResp.ok) {
        throw new Error('GitHub kullanıcı bilgisi alınamadı');
      }

      const user = (await userResp.json()) as GitHubUser;
      const sid = crypto.randomBytes(24).toString('hex');
      sessions.set(sid, {
        accessToken: tokenData.access_token,
        user,
        createdAt: Date.now()
      });

      res.cookie('gh_session', sid, {
        httpOnly: true,
        sameSite: 'none',
        secure: true,
        path: '/',
        maxAge: 7 * 24 * 60 * 60 * 1000
      });

      res.send(`
        <html>
          <body style="font-family: system-ui, sans-serif; padding: 24px; color: #0f172a;">
            <script>
              if (window.opener) {
                window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS' }, '*');
                window.close();
              } else {
                window.location.href = '/';
              }
            </script>
            <p>GitHub bağlantısı başarılı. Bu pencere otomatik olarak kapanacaktır.</p>
          </body>
        </html>
      `);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Bilinmeyen hata';
      res.status(500).send(`
        <html>
          <body style="font-family: system-ui, sans-serif; padding: 24px;">
            <p>GitHub bağlantısı sırasında hata oluştu: ${message}</p>
          </body>
        </html>
      `);
    }
  };

  app.get(['/auth/callback', '/auth/callback/'], handleGitHubCallback);

  app.post('/api/auth/github/logout', (req, res) => {
    const active = getSessionFromRequest(req);
    if (active) {
      sessions.delete(active.sessionId);
    }
    res.clearCookie('gh_session', {
      httpOnly: true,
      sameSite: 'none',
      secure: true,
      path: '/'
    });
    res.json({ ok: true });
  });

  app.get('/api/github/repos', async (req, res) => {
    const active = getSessionFromRequest(req);
    if (!active) {
      res.status(401).json({ error: 'GitHub oturumu bulunamadı.' });
      return;
    }

    try {
      const resp = await fetch('https://api.github.com/user/repos?sort=updated&per_page=100&affiliation=owner,collaborator', {
        headers: {
          Authorization: `Bearer ${active.session.accessToken}`,
          Accept: 'application/vnd.github+json',
          'User-Agent': 'ExcelLab-App'
        }
      });

      if (!resp.ok) {
        const text = await resp.text();
        res.status(resp.status).json({ error: text || 'Depolar listelenemedi.' });
        return;
      }

      const repos = (await resp.json()) as Array<{
        id: number;
        name: string;
        full_name: string;
        private: boolean;
        default_branch: string;
        html_url: string;
        owner: { login: string };
      }>;

      res.json({
        repos: repos.map((r) => ({
          id: r.id,
          name: r.name,
          fullName: r.full_name,
          owner: r.owner.login,
          isPrivate: r.private,
          defaultBranch: r.default_branch,
          htmlUrl: r.html_url
        }))
      });
    } catch {
      res.status(500).json({ error: 'GitHub depoları alınırken ağ hatası oluştu.' });
    }
  });

  app.post('/api/github/repos', async (req, res) => {
    const active = getSessionFromRequest(req);
    if (!active) {
      res.status(401).json({ error: 'GitHub oturumu bulunamadı.' });
      return;
    }

    const { name, description, isPrivate } = req.body as {
      name?: string;
      description?: string;
      isPrivate?: boolean;
    };

    const cleanName = (name || '').trim().replace(/[^a-zA-Z0-9._-]/g, '-');
    if (!cleanName) {
      res.status(400).json({ error: 'Geçerli bir depo adı girin.' });
      return;
    }

    try {
      const resp = await fetch('https://api.github.com/user/repos', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${active.session.accessToken}`,
          Accept: 'application/vnd.github+json',
          'Content-Type': 'application/json',
          'User-Agent': 'ExcelLab-App'
        },
        body: JSON.stringify({
          name: cleanName,
          description: description || 'Uygulamalı Excel Alıştırma Soruları (HTML)',
          private: Boolean(isPrivate),
          auto_init: true
        })
      });

      const data = (await resp.json()) as {
        id?: number;
        name?: string;
        full_name?: string;
        private?: boolean;
        default_branch?: string;
        html_url?: string;
        owner?: { login: string };
        message?: string;
      };

      if (!resp.ok || !data.name || !data.owner) {
        res.status(resp.status).json({ error: data.message || 'Depo oluşturulamadı.' });
        return;
      }

      res.json({
        repo: {
          id: data.id,
          name: data.name,
          fullName: data.full_name,
          owner: data.owner.login,
          isPrivate: Boolean(data.private),
          defaultBranch: data.default_branch || 'main',
          htmlUrl: data.html_url
        }
      });
    } catch {
      res.status(500).json({ error: 'Depo oluşturulurken hata oluştu.' });
    }
  });

  app.post('/api/github/publish', async (req, res) => {
    const active = getSessionFromRequest(req);
    if (!active) {
      res.status(401).json({ error: 'GitHub oturumu bulunamadı.' });
      return;
    }

    const { owner, repo, filePath, content, commitMessage, branch, enablePages } = req.body as {
      owner?: string;
      repo?: string;
      filePath?: string;
      content?: string;
      commitMessage?: string;
      branch?: string;
      enablePages?: boolean;
    };

    if (!owner || !repo || !filePath || !content) {
      res.status(400).json({ error: 'Eksik yayınlama parametresi.' });
      return;
    }

    const cleanPath = filePath.replace(/^\/+/, '').trim();
    const targetBranch = (branch || 'main').trim();
    const encodedPath = cleanPath.split('/').map(encodeURIComponent).join('/');
    const apiBase = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${encodedPath}`;

    try {
      let existingSha: string | undefined;
      const checkResp = await fetch(`${apiBase}?ref=${encodeURIComponent(targetBranch)}`, {
        headers: {
          Authorization: `Bearer ${active.session.accessToken}`,
          Accept: 'application/vnd.github+json',
          'User-Agent': 'ExcelLab-App'
        }
      });
      if (checkResp.ok) {
        const existing = (await checkResp.json()) as { sha?: string };
        existingSha = existing.sha;
      }

      const putResp = await fetch(apiBase, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${active.session.accessToken}`,
          Accept: 'application/vnd.github+json',
          'Content-Type': 'application/json',
          'User-Agent': 'ExcelLab-App'
        },
        body: JSON.stringify({
          message: commitMessage || `Add ${cleanPath} via ExcelLab`,
          content: Buffer.from(content, 'utf8').toString('base64'),
          branch: targetBranch,
          ...(existingSha ? { sha: existingSha } : {})
        })
      });

      const putData = (await putResp.json()) as {
        content?: { html_url?: string; path?: string };
        message?: string;
      };

      if (!putResp.ok) {
        res.status(putResp.status).json({ error: putData.message || 'Dosya GitHub deposuna eklenemedi.' });
        return;
      }

      let pagesUrl: string | null = null;
      if (enablePages) {
        await fetch(`https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/pages`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${active.session.accessToken}`,
            Accept: 'application/vnd.github+json',
            'Content-Type': 'application/json',
            'User-Agent': 'ExcelLab-App'
          },
          body: JSON.stringify({
            source: { branch: targetBranch, path: '/' }
          })
        });
        const cleanPagePath = cleanPath.endsWith('index.html')
          ? cleanPath.slice(0, -'index.html'.length)
          : cleanPath;
        pagesUrl = `https://${owner}.github.io/${repo}/${cleanPagePath}`;
      }

      res.json({
        ok: true,
        fileUrl: putData.content?.html_url || `https://github.com/${owner}/${repo}/blob/${targetBranch}/${cleanPath}`,
        pagesUrl
      });
    } catch {
      res.status(500).json({ error: 'GitHub yayını sırasında ağ hatası oluştu.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
