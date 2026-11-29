export default function Page() {
  return (
    <main
      style={{
        display: 'flex',
        minHeight: '100vh',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        backgroundColor: '#211719',
        color: '#FAF8F6',
        fontFamily: 'system-ui, sans-serif',
        textAlign: 'center',
        padding: '24px',
      }}
    >
      <h1 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '0.16em' }}>
        EMERG
      </h1>
      <p style={{ color: '#D1CCDC', fontSize: '0.95rem' }}>
        Unfold Possibilities — Jabalpur, India
      </p>
      <a
        href="/index.html"
        style={{
          marginTop: '8px',
          padding: '10px 20px',
          borderRadius: '999px',
          backgroundColor: '#FAF8F6',
          color: '#211719',
          fontWeight: 600,
          fontSize: '0.875rem',
          textDecoration: 'none',
        }}
      >
        Visit EMERG Studio
      </a>
    </main>
  )
}
