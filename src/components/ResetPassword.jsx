import { useState } from 'react';
import { resetPassword } from '../services/AuthService';

export default function ResetPassword({
  initialEmail = '',
  infoMessage = '',
  onBackToForgot,
  onBackToLogin,
}) {
  const [email, setEmail] = useState(initialEmail);
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');

  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState(infoMessage);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!email.trim() || !token.trim()) {
      setError('Informe o e-mail e o token de recuperação.');
      return;
    }

    if (password.length < 8) {
      setError('A nova senha deve ter pelo menos 8 caracteres.');
      return;
    }

    if (password !== passwordConfirmation) {
      setError('A confirmação de senha não confere.');
      return;
    }

    setLoading(true);
    try {
      await resetPassword({
        email: email.trim(),
        token: token.trim(),
        password,
        passwordConfirmation,
      });

      setSuccessMsg('Senha redefinida com sucesso! Redirecionando para o login...');
      setTimeout(() => {
        if (onBackToLogin) onBackToLogin();
      }, 1200);
    } catch (err) {
      setError(err?.message || 'Não foi possível redefinir a senha.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section style={styles.card}>
      <h1 style={styles.title}>Redefinir Senha</h1>
      <p style={styles.subtitle}>
        Informe o token recebido e escolha sua nova senha.
      </p>

      {successMsg && <div style={styles.alertSuccess}>{successMsg}</div>}
      {error && <div style={styles.alertError}>{error}</div>}

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.fieldGroup}>
          <label htmlFor="reset-email" style={styles.label}>
            E-mail
          </label>
          <input
            id="reset-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            autoComplete="email"
            style={styles.input}
          />
        </div>

        <div style={styles.fieldGroup}>
          <label htmlFor="reset-token" style={styles.label}>
            Token
          </label>
          <input
            id="reset-token"
            type="text"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Cole o token aqui"
            autoComplete="one-time-code"
            style={styles.input}
          />
        </div>

        <div style={styles.fieldGroup}>
          <label htmlFor="new-password" style={styles.label}>
            Nova senha
          </label>
          <input
            id="new-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mínimo 8 caracteres"
            autoComplete="new-password"
            style={styles.input}
          />
        </div>

        <div style={styles.fieldGroup}>
          <label htmlFor="confirm-password" style={styles.label}>
            Confirmar nova senha
          </label>
          <input
            id="confirm-password"
            type="password"
            value={passwordConfirmation}
            onChange={(e) => setPasswordConfirmation(e.target.value)}
            placeholder="Repita a nova senha"
            autoComplete="new-password"
            style={styles.input}
          />
        </div>

        <button type="submit" disabled={loading} style={styles.submitBtn}>
          {loading ? 'Salvando...' : 'Redefinir senha'}
        </button>
      </form>

      <div style={styles.footerActions}>
        {onBackToForgot && (
          <button type="button" onClick={onBackToForgot} style={styles.linkBtn}>
            Pedir novo token
          </button>
        )}
        <button type="button" onClick={onBackToLogin} style={styles.linkBtn}>
          Voltar para o login
        </button>
      </div>
    </section>
  );
}

const styles = {
  card: {
    width: '100%',
    maxWidth: '400px',
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '32px 28px',
    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.12)',
    boxSizing: 'border-box',
    fontFamily: 'sans-serif',
  },
  title: {
    margin: '0 0 6px 0',
    fontSize: '24px',
    color: '#1d2eff',
    textAlign: 'center',
  },
  subtitle: {
    margin: '0 0 22px 0',
    fontSize: '14px',
    color: '#666666',
    textAlign: 'center',
  },
  alertError: {
    backgroundColor: '#ffe5e5',
    color: '#b00020',
    padding: '10px 12px',
    borderRadius: '8px',
    fontSize: '13px',
    marginBottom: '16px',
  },
  alertSuccess: {
    backgroundColor: '#e6f4ea',
    color: '#137333',
    padding: '10px 12px',
    borderRadius: '8px',
    fontSize: '13px',
    marginBottom: '16px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  },
  label: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#333333',
  },
  input: {
    width: '100%',
    height: '42px',
    padding: '0 12px',
    borderRadius: '8px',
    border: '1px solid #cccccc',
    fontSize: '14px',
    boxSizing: 'border-box',
    outline: 'none',
  },
  submitBtn: {
    height: '44px',
    marginTop: '4px',
    borderRadius: '999px',
    border: 'none',
    backgroundColor: '#1d2eff',
    color: '#ffffff',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  footerActions: {
    marginTop: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
  },
  linkBtn: {
    background: 'none',
    border: 'none',
    padding: 0,
    color: '#1d2eff',
    fontWeight: '600',
    fontSize: '13px',
    cursor: 'pointer',
  },
};