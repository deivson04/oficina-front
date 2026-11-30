import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export default function ForgotPassword({ onBackToLogin }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [apiError, setApiError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      setError('O e-mail é obrigatório.');
      return false;
    }

    if (!emailRegex.test(email)) {
      setError('Informe um e-mail válido.');
      return false;
    }

    setError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    setSuccessMsg('');

    if (!validate()) return;

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        setApiError(
          data.message || 'Não foi possível enviar as instruções de recuperação.'
        );
        return;
      }

      setSuccessMsg(
        data.message ||
          'Se o e-mail estiver cadastrado, você receberá as instruções para redefinir sua senha.'
      );
      setEmail('');
    } catch {
      setApiError('Erro de conexão com o servidor. Verifique se o back-end está ativo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section style={styles.card}>
      <h1 style={styles.title}>Gestor - Recuperar Senha</h1>
      <p style={styles.subtitle}>
        Informe seu e-mail para receber o link de redefinição
      </p>

      {apiError && <div style={styles.alertError}>{apiError}</div>}
      {successMsg && <div style={styles.alertSuccess}>{successMsg}</div>}

      <form onSubmit={handleSubmit} noValidate style={styles.form}>
        <div style={styles.fieldGroup}>
          <label htmlFor="forgot-email" style={styles.label}>
            E-mail
          </label>
          <input
            id="forgot-email"
            type="email"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              ...styles.input,
              ...(error ? styles.inputError : {}),
            }}
          />
          {error && <span style={styles.errorText}>{error}</span>}
        </div>

        <button type="submit" disabled={loading} style={styles.submitBtn}>
          {loading ? 'Enviando...' : 'Enviar instruções'}
        </button>
      </form>

      <p style={styles.footerText}>
        Lembrou a senha?{' '}
        <button type="button" onClick={onBackToLogin} style={styles.linkBtn}>
          Voltar para o login
        </button>
      </p>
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
  inputError: {
    borderColor: '#d32f2f',
  },
  errorText: {
    fontSize: '12px',
    color: '#d32f2f',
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
  footerText: {
    margin: '20px 0 0 0',
    fontSize: '13px',
    color: '#555555',
    textAlign: 'center',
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