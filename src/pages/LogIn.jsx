import { useState } from 'react';
import './style.scss';
import { SvgButton } from '../components/SvgButton';
import { useAuth } from '../components/Header/User/AuthContext';
import { jwtDecode } from 'jwt-decode';  // Import jwt-decode

export function LogIn() {
  const { user, login: authLogin, logout } = useAuth();

  const [username, setusername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [login, setLogin] = useState(false);

  const [focusedInput, setFocusedInput] = useState(null);
  const [isLoginValid, setLoginValid] = useState(true);
  const [isSignupValid, setSignupValid] = useState(true);

  const backend_url = 'http://localhost:3000'; // You can move this to an .env or config file

  const toggle = () => {
    setLogin((prevState) => !prevState);
  };

  const handleInputClick = (inputName) => {
    setFocusedInput(inputName);
  };

  const isFocused = (inputName) => {
    return focusedInput === inputName;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username: username, password: loginPassword }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log('Login successful:', data);

        // Decode the token
        const decodedToken = jwtDecode(data.token);
        console.log('Decoded token:', decodedToken);

        // Now pass the decoded data (e.g., username, group) to the authLogin function
        //authLogin(decodedToken); // You can store username, group, etc., from the decoded token

        login({ username: data.user.username, group: data.user.groups });
        console.log(data.user.username);
        window.location.href = '/'; // Or use navigate() if using React Router
      } else {
        setLoginValid(false);
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      console.error('Error:', error);
      setLoginValid(false);
    }
  };

  if (user) {
    return (
      <div className="login_logged-in">
        <p>
          Welcome, <b>{user.username}</b>!
        </p>
        <button className="login_logout" onClick={logout}>
          Log Out
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="join-container">
        <div className="join-container__inner">
          <h2>
            Log In
          </h2>
          <span>
            <input
              type="text"
              onClick={() => handleInputClick('username')}
              className={`${isFocused('username') ? 'focus' : ''} ${isLoginValid ? '' : 'invalid'}`}
              value={username}
              onChange={(event) => setusername(event.target.value)}
            />
            <label className={isFocused('username') || username ? 'focused' : ''}>Username</label>
          </span>
          <br />
          <span>
            <input
              type="password"
              value={loginPassword}
              onClick={() => handleInputClick('loginPassword')}
              className={`${isFocused('loginPassword') ? 'focus' : ''} ${isLoginValid ? '' : 'invalid'}`}
              onChange={(event) => setLoginPassword(event.target.value)}
            />
            <label className={isFocused('loginPassword') || loginPassword ? 'focused' : ''}>Password</label>
          </span>

          {!isLoginValid && <p className="error-message">Username or password incorrect</p>}
          <br />
          <form onSubmit={handleLogin}>
            <SvgButton text={'Log In'} />
          </form>
        </div>

        <div className="join-container__inner">
          <h2>
            Sign Up
          </h2>
          <span>
            <input
              type="text"
              className={isFocused('signupName') ? 'focus' : ''}
              value={signupName}
              disabled
              onChange={(event) => setSignupName(event.target.value)}
            />
            <label className={isFocused('signupName') || signupName ? 'focused' : ''}>Username</label>
          </span>
          <br />
          <span>
            <input
              type="password"
              disabled
              className={isFocused('signupPassword') ? 'focus' : ''}
              value={signupPassword}
              onChange={(event) => setSignupPassword(event.target.value)}
            />
            <label className={isFocused('signupPassword') || signupPassword ? 'focused' : ''}>Password</label>
          </span>

          <form>
            <SvgButton text={'Sign Up'} />
          </form>
        </div>
      </div>

      <div className="overlay_container">
        <div
          className="join-container__inner overlay"
          style={{
            transform: !login ? 'translateX(100%)' : 'translateX(0)',
            opacity: !login ? '1' : '0',
            zIndex: !login ? '1' : '0',
          }}
        >
          <h2>Welcome back</h2>
          <p>Don't have an account?</p>
          <br />
          <button onClick={toggle}>Sign up</button>
        </div>
        <div
          className="join-container__inner overlay"
          style={{
            transform: login ? 'translateX(-100%)' : 'translateX(0)',
            opacity: !login ? '0' : '1',
            zIndex: !login ? '0' : '1',
          }}
        >
          <h2>Create Account</h2>
          <p>Already a member?</p> <br />
          <button onClick={toggle}>Log In</button>
        </div>
      </div>
    </>
  );
}
