import React, {useState, useEffect, useRef} from 'react';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8080';

function App(){
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState('');
  const [loginInfo, setLoginInfo] = useState({username:'', password:''});
  const [live, setLive] = useState([]);
  const es = useRef(null);

  useEffect(()=>{
    if(token) {
      localStorage.setItem('token', token);
      connectSSE();
    } else {
      localStorage.removeItem('token');
      disconnectSSE();
    }
    // eslint-disable-next-line
  }, [token]);

  function connectSSE(){
    if(es.current) return;
    es.current = new EventSource(API_BASE + '/api/analytics/stream');
    es.current.onmessage = e => {
      try {
        const j = JSON.parse(e.data);
        setLive(prev => [j, ...prev].slice(0, 20));
      } catch(err) { console.error(err); }
    };
    es.current.onerror = () => {
      // reconnect later
      es.current.close();
      es.current = null;
      setTimeout(connectSSE, 2000);
    };
  }

  function disconnectSSE(){
    if(es.current){ es.current.close(); es.current = null; }
    setLive([]);
  }

  const register = async () => {
    try {
      const res = await axios.post(API_BASE + '/api/auth/register', loginInfo);
      if(res.data.token){ setToken(res.data.token); setUser(loginInfo.username); }
    } catch(e){ alert('Register failed'); }
  };

  const login = async ()=> {
    try {
      const res = await axios.post(API_BASE + '/api/auth/login', loginInfo);
      if(res.data.token){ setToken(res.data.token); setUser(loginInfo.username); }
    } catch(e){ alert('Login failed'); }
  };

  const logout = ()=> { setToken(''); setUser(''); };

  return (
    <div className="container">
      <div className="header">
        <h1>Smart Utility Dashboard ⚡</h1>
        <div>{user ? <><span>Hi, {user}</span><button className="btn" onClick={logout} style={{marginLeft:8}}>Logout</button></> : <span>Not signed in</span>}</div>
      </div>

      {!token && <div className="card">
        <h3>Sign in / Register</h3>
        <input className="input" placeholder="username" value={loginInfo.username} onChange={e=>setLoginInfo({...loginInfo, username:e.target.value})} />
        <input className="input" type="password" placeholder="password" value={loginInfo.password} onChange={e=>setLoginInfo({...loginInfo, password:e.target.value})} />
        <div style={{marginTop:8}}>
          <button className="btn" onClick={login}>Login</button>
          <button className="btn" onClick={register} style={{marginLeft:8}}>Register</button>
        </div>
      </div>}

      {token && <div className="card">
        <h3>Live Analytics (SSE)</h3>
        <div>Latest usage: <span className="live">{live.length ? live[0].usage + ' kW' : '—'}</span></div>
        <ul>
          {live.map((l, idx) => <li key={idx}>{new Date(l.timestamp).toLocaleTimeString()} — {l.usage} kW</li>)}
        </ul>
      </div>}
    </div>
  );
}

export default App;
