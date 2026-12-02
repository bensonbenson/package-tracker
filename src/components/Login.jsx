import React, { useState, useContext } from 'react';
import { AuthContext } from './AuthContext';
import '../styles/Login.css';

const Login = () => {
  const [password, setPassword] = useState('');
  const [isPasswordInvalid, setIsPasswordInvalid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useContext(AuthContext);

  const handleLogin = async (event) => {
    event.preventDefault();
    setIsPasswordInvalid(false);
    setIsSubmitting(true);

    const success = await login(password);
    if (!success) {
      setIsPasswordInvalid(true);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="centerLogin">
      <form onSubmit={handleLogin}>
        <h1>Please sign in</h1>
        <div>
          <input
            type="password"
            name="password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <input type="submit" value="Submit" disabled={isSubmitting} />
        </div>
      </form>
      {isPasswordInvalid && (
        <p className="passwordIncorrect">password incorrect</p>
      )}
    </div>
  );
};

export default Login;
