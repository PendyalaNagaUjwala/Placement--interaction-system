import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (email.includes('student')) navigate('/student');
    else if (email.includes('techcorp')) navigate('/employer');
    else if (email.includes('university')) navigate('/officer');
  };

  return (
    <div>
      <input type="email" placeholder="Enter your email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Enter your password" onChange={e => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}