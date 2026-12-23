// ---------------------------------------------------------------------------
// Configuração
// ---------------------------------------------------------------------------
const API_BASE_URL =
  import.meta.env.VITE_API_URL ??
  (import.meta.env.DEV ? 'http://127.0.0.1:8080/api' : undefined);

if (!API_BASE_URL) {
  throw new Error('VITE_API_URL não configurada.');
}

// true  -> autenticação por cookie HttpOnly (Laravel Sanctum modo SPA) [recomendado]
// false -> API devolve um token e você decide onde guardá-lo
const USE_COOKIES = import.meta.env.VITE_USE_COOKIES === 'true';

const REQUEST_TIMEOUT_MS = 15000;
const API_ORIGIN = new URL(API_BASE_URL).origin;

const GENERIC_LOGIN_ERROR = 'E-mail ou senha inválidos.';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const clean = (value) => String(value ?? '').trim();
const cleanEmail = (value) => clean(value).toLowerCase();

function extractFieldErrors(errorsObj) {
  // Objeto sem protótipo: chaves vindas da API (ex.: "__proto__") não causam problemas.
  const mapped = Object.create(null);
  if (!errorsObj || typeof errorsObj !== 'object') return mapped;

  for (const [field, messages] of Object.entries(errorsObj)) {
    const key = field === 'password_confirmation' ? 'passwordConfirmation' : field;
    if (Array.isArray(messages) && messages.length > 0) {
      mapped[key] = String(messages[0]);
    } else if (typeof messages === 'string') {
      mapped[key] = messages;
    }
  }
  return mapped;
}

function getDefaultMessageByStatus(status) {
  switch (status) {
    case 400:
      return 'Dados inválidos ou campos obrigatórios não preenchidos.';
    case 401:
      return 'Credenciais inválidas.';
    case 403:
      return 'Você não tem permissão para realizar esta ação.';
    case 404:
      return 'Recurso não encontrado.';
    case 409:
      return 'Não foi possível concluir o cadastro com os dados informados.';
    case 419:
      return 'Sessão expirada. Recarregue a página e tente novamente.';
    case 422:
      return 'Verifique os dados informados.';
    case 429:
      return 'Muitas tentativas. Aguarde um pouco e tente novamente.';
    default:
      return status >= 500
        ? 'Erro interno do servidor. Tente novamente mais tarde.'
        : 'Não foi possível concluir a solicitação.';
  }
}

function getCookie(name) {
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split('=').slice(1).join('=')) : null;
}

function buildError(message, status, fieldErrors = Object.create(null)) {
  const error = new Error(message);
  error.status = status;
  error.fieldErrors = fieldErrors;
  return error;
}

async function fetchWithTimeout(url, options) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw buildError('O servidor demorou demais para responder. Tente novamente.', 0);
    }
    throw buildError(
      'Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.',
      0
    );
  } finally {
    clearTimeout(timer);
  }
}

// Sanctum (modo SPA) exige o cookie CSRF antes de POSTs com sessão.
async function ensureCsrfCookie() {
  if (!USE_COOKIES) return;
  await fetchWithTimeout(`${API_ORIGIN}/sanctum/csrf-cookie`, {
    method: 'GET',
    credentials: 'include',
    headers: { Accept: 'application/json' },
  });
}

// ---------------------------------------------------------------------------
// Requisição base
// options.genericMessage: mensagem fixa para erros 400/401/404/409/422 sem detalhes
// (evita enumeração de usuários no login).
// ---------------------------------------------------------------------------
async function postJson(endpoint, payload, { genericMessage } = {}) {
  await ensureCsrfCookie();

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };

  if (USE_COOKIES) {
    const xsrf = getCookie('XSRF-TOKEN');
    if (xsrf) headers['X-XSRF-TOKEN'] = xsrf;
  }

  const response = await fetchWithTimeout(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    headers,
    credentials: USE_COOKIES ? 'include' : 'omit',
    body: JSON.stringify(payload),
  });

  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    const isServerError = response.status >= 500;

    // Erros de validação (422) continuam por campo; o resto pode ser genérico.
    const fieldErrors =
      response.status === 422 && !genericMessage
        ? extractFieldErrors(data.errors)
        : Object.create(null);

    const firstFieldMessage = Object.values(fieldErrors)[0];

    // Nunca repassa mensagem do servidor em erros 5xx (pode vazar detalhes internos).
    const serverMessage =
      !isServerError && typeof data.message === 'string' ? data.message : null;

    const message =
      (genericMessage && !isServerError && response.status !== 429
        ? genericMessage
        : null) ||
      serverMessage ||
      firstFieldMessage ||
      getDefaultMessageByStatus(response.status);

    throw buildError(message, response.status, fieldErrors);
  }

  return data;
}

// ---------------------------------------------------------------------------
// API pública
// ---------------------------------------------------------------------------
export function registerUser(payload) {
  return postJson('/register', {
    name: clean(payload?.name),
    email: cleanEmail(payload?.email),
    phone: clean(payload?.phone),
    password: payload?.password ?? '',
    password_confirmation: payload?.passwordConfirmation ?? '',
  });
}

export function loginUser(payload) {
  return postJson(
    '/login',
    {
      email: cleanEmail(payload?.email),
      password: payload?.password ?? '',
    },
    { genericMessage: GENERIC_LOGIN_ERROR }
  );
}

// Na tela, mostre SEMPRE a mesma mensagem de sucesso, exista o e-mail ou não:
// "Se este e-mail estiver cadastrado, enviaremos as instruções."
export function forgotPassword(payload) {
  return postJson('/forgot-password', {
    email: cleanEmail(payload?.email),
  });
}

export function resetPassword(payload) {
  return postJson('/reset-password', {
    token: clean(payload?.token),
    email: cleanEmail(payload?.email),
    password: payload?.password ?? '',
    password_confirmation: payload?.passwordConfirmation ?? '',
  });
}

