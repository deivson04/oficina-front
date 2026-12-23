export default function Dashboard({ user, onLogout }) {
  const cards = [
    { label: 'Clientes', value: 0, hint: 'Carteira de clientes' },
    { label: 'Veículos', value: 0, hint: 'Carros cadastrados' },
    { label: 'Ordens abertas', value: 0, hint: 'Serviços em andamento' },
    { label: 'Garantias ativas', value: 0, hint: 'Dentro do prazo' },
  ];

  const actions = [
    'Buscar veículo pela placa',
    'Novo cliente',
    'Nova ordem de serviço',
  ];

  return (
    <section style={styles.page}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>Gestor Fácil</h1>
          <p style={styles.subtitle}>
            Olá{user?.name ? `, ${user.name}` : ''}. Aqui está o resumo da sua oficina.
          </p>
        </div>

        <button type="button" onClick={onLogout} style={styles.logoutBtn}>
          Sair
        </button>
      </header>

      <div style={styles.cardsGrid}>
        {cards.map((card) => (
          <article key={card.label} style={styles.card}>
            <span style={styles.cardLabel}>{card.label}</span>
            <strong style={styles.cardValue}>{card.value}</strong>
            <span style={styles.cardHint}>{card.hint}</span>
          </article>
        ))}
      </div>

      <section style={styles.panel}>
        <h2 style={styles.panelTitle}>Ações rápidas</h2>
        <div style={styles.actions}>
          {actions.map((action) => (
            <button key={action} type="button" disabled style={styles.actionBtn}>
              {action}
              <span style={styles.soon}>em breve</span>
            </button>
          ))}
        </div>
      </section>

      <section style={styles.panel}>
        <h2 style={styles.panelTitle}>Ordens de serviço recentes</h2>
        <p style={styles.emptyText}>
          Nenhuma ordem ainda. Quando você cadastrar o primeiro cliente e veículo,
          os serviços aparecem aqui.
        </p>
      </section>
    </section>
  );
}

const styles = {
  page: {
    width: '100%',
    maxWidth: '980px',
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
    fontFamily: 'sans-serif',
    boxSizing: 'border-box',
  },
  header: {
    backgroundColor: '#ffffff',
    borderRadius: '18px',
    padding: '24px 28px',
    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.08)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '16px',
    flexWrap: 'wrap',
  },
  title: {
    margin: 0,
    fontSize: '28px',
    color: '#1d2eff',
  },
  subtitle: {
    margin: '6px 0 0 0',
    fontSize: '14px',
    color: '#555555',
  },
  logoutBtn: {
    height: '42px',
    padding: '0 22px',
    borderRadius: '999px',
    border: '1px solid #1d2eff',
    backgroundColor: '#ffffff',
    color: '#1d2eff',
    fontWeight: '600',
    cursor: 'pointer',
  },
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '14px',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '20px',
    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  cardLabel: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#555555',
  },
  cardValue: {
    fontSize: '34px',
    lineHeight: 1,
    color: '#1d2eff',
  },
  cardHint: {
    fontSize: '13px',
    color: '#777777',
  },
  panel: {
    backgroundColor: '#ffffff',
    borderRadius: '18px',
    padding: '24px 28px',
    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.08)',
  },
  panelTitle: {
    margin: '0 0 16px 0',
    fontSize: '18px',
    color: '#222222',
  },
  actions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
  },
  actionBtn: {
    minHeight: '44px',
    padding: '10px 18px',
    borderRadius: '999px',
    border: '1px solid #cccccc',
    backgroundColor: '#f5f5f5',
    color: '#777777',
    fontWeight: '600',
    cursor: 'not-allowed',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
  },
  soon: {
    fontSize: '11px',
    fontWeight: '700',
    textTransform: 'uppercase',
    color: '#1d2eff',
  },
  emptyText: {
    margin: 0,
    fontSize: '14px',
    color: '#666666',
    lineHeight: 1.5,
  },
};