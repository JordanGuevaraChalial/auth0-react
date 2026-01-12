import { useAuth0 } from '@auth0/auth0-react'
import Profile from './components/Profile.jsx'
import NavigationBar from './components/NavigationBar.jsx'
import './App.css'

function App() {
  const { isAuthenticated, isLoading, error } = useAuth0();

  if (isLoading) {
    return <div className="cargando">Cargando...</div>
  }

  if (error) {
    return <div className="error">Error: {error.message}</div>
  }

  return (
    <>
      <NavigationBar />
      <div className="contenedor">
        {isAuthenticated ? (
          <>
            <h1>Bienvenido de nuevo</h1>
            <Profile />
          </>
        ) : (
          <div className="hero">
            <h1>Autenticación con Auth0</h1>
            <p>Por favor, inicia sesión desde la barra superior para continuar.</p>
          </div>
        )}
      </div>
    </>
  );
}

export default App;