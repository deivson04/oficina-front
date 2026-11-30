import { Component, useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import ForgotPassword from './components/ForgotPassword';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: '100vh',
            padding: '24px',
            backgroundColor: '#121212',
            color: '#ff6b6b',
            fontFamily: 'sans-serif',
          }}
        >
          <h3 style={{ marginTop: 0 }}>Erro ao renderizar a tela:</h3>
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: '13px' }}>
            {String(this.state.error?.message || this.state.error)}
          </pre>
        </div>
      );
    }

    return this.props.children;
  }
}

export default function App() {
  const [screen, setScreen] = useState('login');
  const [authData, setAuthData] = useState(null);

  const handleLogout = () => {
    sessionStorage.removeItem('gestor_token');
    setAuthData(null);
    setScreen('login');
  };

  return (
    <ErrorBoundary>
      <main style={styles.wrapper}>
        {authData ? (
          <div style={styles.sessionCard}>
            <h1 style={styles.sessionTitle}>Gestor</h1>
            <p style={styles.sessionText}>
              Sessão iniciada com sucesso
              {authData?.user?.name ? `, ${authData.user.name}` : ''}.
            </p>
            <button type="button" onClick={handleLogout} style={styles.logoutButton}>
              Sair
            </button>
          </div>
        ) : (
          <>
            {screen === 'login' && (
              <Login
                onSwitchToRegister={() => setScreen('register')}
                onSwitchToForgotPassword={() => setScreen('forgot-password')}
                onLoginSuccess={(data) => setAuthData(data || { loggedIn: true })}
              />
            )}

            {screen === 'register' && (
              <Register onSwitchToLogin={() => setScreen('login')} />
            )}

            {screen === 'forgot-password' && (
              <ForgotPassword onBackToLogin={() => setScreen('login')} />
            )}
          </>
        )}
      </main>
    </ErrorBoundary>
  );
}

const styles = {
  wrapper: {
    minHeight: '100vh',
    width: '100%',
    backgroundColor: '#dcdcdc',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '16px',
    boxSizing: 'border-box',
  },
  sessionCard: {
    width: '100%',
    maxWidth: '400px',
    backgroundColor: '#ffffff',
    borderRadius: '18px',
    padding: '32px 28px',
    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.08)',
    textAlign: 'center',
    boxSizing: 'border-box',
  },
  sessionTitle: {
    margin: '0 0 12px 0',
    fontSize: '28px',
    color: '#233dff',
  },
  sessionText: {
    margin: '0 0 20px 0',
    fontSize: '14px',
    color: '#333333',
  },
  logoutButton: {
    height: '42px',
    padding: '0 24px',
    borderRadius: '999px',
    border: 'none',
    backgroundColor: '#1d2eff',
    color: '#ffffff',
    fontWeight: '600',
    cursor: 'pointer',
  },
};  