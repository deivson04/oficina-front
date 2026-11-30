import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export default function Login({
  onSwitchToRegister,
  onSwitchToForgotPassword,
  onLoginSuccess,
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      newErrors.email = 'O e-mail é obrigatório.';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Informe um e-mail válido.';
    }

    if (!password) {
      newErrors.password = 'A senha é obrigatória.';
    } else if (password.length < 6) {
      newErrors.password = 'A senha deve ter pelo menos 6 caracteres.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    if (!validate()) return;

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setApiError(data.message || 'Credenciais inválidas. Verifique seus dados.');
        return;
      }

      if (onLoginSuccess) {
        onLoginSuccess(data);
      }
    } catch {
      setApiError('Não foi possível conectar ao servidor. Verifique se o back-end está ativo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section style={styles.card}>
      <h1 style={styles.title}>Gestor - Login</h1>
      <p style={styles.subtitle}>Acesse sua conta para gerenciar a oficina</p>

      {apiError && <div style={styles.alertError}>{apiError}</div>}

      <form onSubmit={handleSubmit} noValidate style={styles.form}>
        <div style={styles.fieldGroup}>
          <label htmlFor="login-email" style={styles.label}>
            E-mail
          </label>
          <input
            id="login-email"
            type="email"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              ...styles.input,
              ...(errors.email ? styles.inputError : {}),
            }}
          />
          {errors.email && <span style={styles.errorText}>{errors.email}</span>}
        </div>

        <div style={styles.fieldGroup}>
          <label htmlFor="login-password" style={styles.label}>
            Senha
          </label>
          <div style={styles.passwordWrapper}>
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                ...styles.input,
                paddingRight: '70px',
                ...(errors.password ? styles.inputError : {}),
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              style={styles.toggleBtn}
            >
              {showPassword ? 'Ocultar' : 'Mostrar'}
            </button>
          </div>
          {errors.password && <span style={styles.errorText}>{errors.password}</span>}
        </div>

        {onSwitchToForgotPassword && (
          <div style={styles.forgotRow}>
            <button
              type="button"
              onClick={onSwitchToForgotPassword}
              style={styles.linkBtn}
            >
              Esqueci minha senha
            </button>
          </div>
        )}

        <button type="submit" disabled={loading} style={styles.submitBtn}>
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      <p style={styles.footerText}>
        Não tem conta?{' '}
        <button type="button" onClick={onSwitchToRegister} style={styles.linkBtn}>
          Cadastre-se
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
  passwordWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  toggleBtn: {
    position: 'absolute',
    right: '10px',
    background: 'none',
    border: 'none',
    color: '#1d2eff',
    fontSize: '12px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  errorText: {
    fontSize: '12px',
    color: '#d32f2f',
  },
  forgotRow: {
    display: 'flex',
    justifyContent: 'flex-end',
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