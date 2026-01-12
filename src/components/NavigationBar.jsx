import { useAuth0 } from "@auth0/auth0-react";

const NavigationBar = () => {
  const { isAuthenticated, loginWithRedirect, logout, user } = useAuth0();

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <h2>Home</h2>
      </div>

      <div className="nav-menu">
        {isAuthenticated ? (
          <div className="nav-user-info">
            <span className="user-greeting">Bienvenido, <strong>{user?.name}</strong></span>
            <button 
              className="btn-logout"
              onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
            >
              Cerrar Sesión
            </button>
          </div>
        ) : (
          <button className="btn-login" onClick={() => loginWithRedirect()}>
            Iniciar Sesión
          </button>
        )}
      </div>
    </nav>
  );
}

export default NavigationBar;