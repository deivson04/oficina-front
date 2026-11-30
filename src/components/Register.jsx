import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export default function Register({ onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    passwordConfirmation: '',
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      newErrors.name = 'O nome completo é obrigatório.';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'O nome deve ter pelo menos 3 caracteres.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'O e-mail é obrigatório.';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Informe um e-mail válido.';
    }

    if (!formData.password) {
      newErrors.password = 'A senha é obrigatória.';
    } else if (formData.password.length < 8) {
      newErrors.password = 'A senha deve ter no mínimo 8 caracteres (letras e números).';
    } else if (!/(?=.*[A-Za-z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'A senha deve conter letras e números.';
    }

    if (formData.passwordConfirmation !== formData.password) {
      newErrors.passwordConfirmation = 'As senhas não coincidem.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    setSuccessMsg('');

    if (!validate()) return;

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          password: formData.password,
          password_confirmation: formData.passwordConfirmation,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.errors) {
          const backendErrors = {};
          Object.keys(data.errors).forEach((key) => {
            backendErrors[key] = data.errors[key][0];
          });
          setErrors(backendErrors);
        }
        setApiError(data.message || 'Não foi possível concluir o cadastro.');
        return;
      }

      setSuccessMsg('Cadastro realizado com sucesso! Redirecionando para o login...');
      setTimeout(() => {
        if (onSwitchToLogin) onSwitchToLogin();
      }, 1500);
    } catch {
      setApiError('Erro de conexão com o servidor. Verifique o back-end.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section style={styles.card}>
      <h1 style={styles.title}>Gestor - Cadastro</h1>
      <p style={styles.subtitle}>Crie sua conta de gestor</p>

      {apiError && <div style={styles.alertError}>{apiError}</div>}
      {successMsg && <div style={styles.alertSuccess}>{successMsg}</div>}

      <form onSubmit={handleSubmit} noValidate style={styles.form}>
        <div style={styles.fieldGroup}>
          <label htmlFor="reg-name" style={styles.label}>
            Nome completo
          </label>
          <input
            id="reg-name"
            type="text"
            placeholder="Ex.: Deivson Araujo"
            value={formData.name}
            onChange={handleChange('name')}
            style={{
              ...styles.input,
              ...(errors.name ? styles.inputError : {}),
            }}
          />
          {errors.name && <span style={styles.errorText}>{errors.name}</span>}
        </div>

        <div style={styles.fieldGroup}>
          <label htmlFor="reg-email" style={styles.label}>
            E-mail
          </label>
          <input
            id="reg-email"
            type="email"
            placeholder="seu@email.com"
            value={formData.email}
            onChange={handleChange('email')}
            style={{
              ...styles.input,
              ...(errors.email ? styles.inputError : {}),
            }}
          />
          {errors.email && <span style={styles.errorText}>{errors.email}</span>}
        </div>

        <div style={styles.fieldGroup}>
          <label htmlFor="reg-password" style={styles.label}>
            Senha
          </label>
          <input
            id="reg-password"
            type="password"
            placeholder="Mínimo 8 caracteres (letra e número)"
            value={formData.password}
            onChange={handleChange('password')}
            style={{
              ...styles.input,
              ...(errors.password ? styles.inputError : {}),
            }}
          />
          {errors.password && <span style={styles.errorText}>{errors.password}</span>}
        </div>

        <div style={styles.fieldGroup}>
          <label htmlFor="reg-password-confirm" style={styles.label}>
            Confirmar senha
          </label>
          <input
            id="reg-password-confirm"
            type="password"
            placeholder="Repita a senha"
            value={formData.passwordConfirmation}
            onChange={handleChange('passwordConfirmation')}
            style={{
              ...styles.input,
              ...(errors.passwordConfirmation ? styles.inputError : {}),
            }}
          />
          {errors.passwordConfirmation && (
            <span style={styles.errorText}>{errors.passwordConfirmation}</span>
          )}
        </div>

        <button type="submit" disabled={loading} style={styles.submitBtn}>
          {loading ? 'Cadastrando...' : 'Criar conta'}
        </button>
      </form>

      <p style={styles.footerText}>
        Já possui uma conta?{' '}
        <button type="button" onClick={onSwitchToLogin} style={styles.linkBtn}>
          Entrar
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