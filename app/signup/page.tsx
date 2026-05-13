'use client';
import { useState } from 'react';

export default function SignupPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

  return (
    <div>
      <h1>Signup Page</h1>

      <form>
        <input type="email" placeholder="Enter email" value = {email}  onChange={(e) => setEmail(e.target.value)} />
        <br />
        <br />

        <input type="password" placeholder="Enter password" value = {password} onChange={(e) => setPassword(e.target.value)}/>
        <br />
        <br />

        <button type="submit">Signup</button>
      </form>
      
    </div>
    
  );
   
}