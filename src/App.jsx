import { useAuth0 } from '@auth0/auth0-react'
import LoginButton from './components/LoginButton'
import LogoutButton from './components/LogoutButton'
import Profile from './components/Profile.jsx'
import NavigationBar from './components/NavigationBar.jsx'
import './App.css'

function App() {
  const {isAuthenticated, isLoading,error} = useAuth0();
  if (isLoading) {
    return <div className="cargando">Cargando...</div>
  }
  if (error) {
    console.error("Error: " + error);
    return <div className="error">Error en la autenticación</div>
  }
  return (
    <div className="contenedor">
      <NavigationBar />
      <h1>Autenticación con Autenticación</h1>
      {isAuthenticated ? <>
        <p>Sesisión Iniciada</p>
        <Profile />
        <LogoutButton/>
      </>:<>
        <p>Inicia sesión para comenzar</p>
        <LoginButton />
      </>}
    </div>
  );
}

export default App
