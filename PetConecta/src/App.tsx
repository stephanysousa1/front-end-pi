import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    // Redirecionar para o site HTML puro
    window.location.href = '/public/index.html';
  }, []);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      textAlign: 'center',
      padding: '2rem'
    }}>
      <div style={{
        width: '4rem',
        height: '4rem',
        borderRadius: '50%',
        backgroundColor: '#3b82f6',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1.5rem',
        fontSize: '2rem'
      }}>
        ❤️
      </div>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#1f2937' }}>
        PetConecta
      </h1>
      <p style={{ color: '#6b7280', marginBottom: '2rem', maxWidth: '400px' }}>
        Redirecionando para o site... Se não for redirecionado automaticamente, 
        clique no botão abaixo.
      </p>
      <a 
        href="/public/index.html" 
        style={{
          display: 'inline-block',
          padding: '0.75rem 2rem',
          backgroundColor: '#3b82f6',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '0.5rem',
          fontWeight: '500'
        }}
      >
        Ir para o Site
      </a>
    </div>
  );
}
