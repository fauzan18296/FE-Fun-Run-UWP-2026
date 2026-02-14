import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);

  const navigate = useNavigate('');

  // Admin credentials
  const ADMIN_CREDENTIALS = {
    username: "admin",
    password: "uwp2026"
  };

  // Session timeout (24 jam dalam milidetik)
  const SESSION_TIMEOUT = 24 * 60 * 60 * 1000;

  // Cek jika sudah login
  useEffect(() => {
    const checkExistingSession = () => {
      const session = localStorage.getItem('adminSession');
      if (session) {
        try {
          const sessionData = JSON.parse(session);
          const currentTime = new Date().getTime();
          
          if (currentTime - sessionData.timestamp < SESSION_TIMEOUT) {
            navigate('/admin');
          } else {
            localStorage.removeItem('adminSession');
          }
        } catch (e) {
          localStorage.removeItem('adminSession');
        }
      }
    };

    checkExistingSession();
    // Focus username input
    document.getElementById('username')?.focus();
  }, [navigate, SESSION_TIMEOUT]);

  const handleLogin = () => {
    // Validasi input
    if (!username.trim() || !password) {
      setError('Username dan password harus diisi');
      return;
    }

    setIsLoading(true);
    setError('');

    // Simulasi delay
    setTimeout(() => {
      if (username === ADMIN_CREDENTIALS.username && 
          password === ADMIN_CREDENTIALS.password) {
        
        // Simpan session
        const sessionData = {
          loggedIn: true,
          timestamp: new Date().getTime(),
          user: username,
          ip: 'localhost'
        };
        
        localStorage.setItem('adminSession', JSON.stringify(sessionData));
        navigate('/admin');
      } else {
        // Login gagal
        setError('Username atau password salah!');
        setPassword('');
        setShake(true);
        setIsLoading(false);
        
        // Hapus efek shake setelah selesai
        setTimeout(() => setShake(false), 500);
        
        // Focus ke password input
        document.getElementById('password')?.focus();
      }
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-[#1a2a6c] to-[#b21f1f] flex justify-center items-center p-5">
      <div className={`bg-white p-10 rounded-2xl shadow-2xl w-full max-w-md text-center ${shake ? 'animate-shake' : ''}`}>
        {/* Logo Section */}
        <div className="mb-8">
          <h1 className="text-4xl text-gray-800 mb-1">
            FunRun<span className="text-red-500">10K</span> Admin
          </h1>
          <p className="text-gray-500 text-sm">Dashboard Management System</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-500 rounded-lg flex items-center justify-center gap-2">
            <i className="fas fa-exclamation-circle"></i>
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <div className="space-y-5">
          <input
            id="username"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setError('');
            }}
            className="w-full p-4 border-2 border-gray-200 rounded-lg text-base transition-all duration-300 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-200"
            disabled={isLoading}
          />
          
          <input
            id="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            onKeyPress={handleKeyPress}
            className="w-full p-4 border-2 border-gray-200 rounded-lg text-base transition-all duration-300 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-200"
            disabled={isLoading}
          />
          
          <button
            onClick={handleLogin}
            disabled={isLoading}
            className={`w-full p-4 text-white font-bold rounded-lg transition-all duration-300 flex items-center justify-center gap-3 ${
              isLoading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-linear-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 hover:-translate-y-0.5'
            }`}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin-slow"></div>
                <span>Sedang login...</span>
              </>
            ) : (
              <>
                <i className="fas fa-sign-in-alt"></i>
                <span>Login</span>
              </>
            )}
          </button>
        </div>

        {/* Back Link */}
        <a 
          href="/" 
          className="inline-block mt-5 text-blue-500 font-medium hover:underline"
          onClick={(e) => {
            e.preventDefault();
            navigate('/')
          }}
        >
          <i className="fas fa-arrow-left mr-1"></i>
          Kembali ke halaman pendaftaran
        </a>
      </div>
    </div>
  );
};

export default Login;