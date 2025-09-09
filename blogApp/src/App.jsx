// App.jsx
import React, { useState, useContext, createContext } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate,
} from "react-router-dom";

// ---- Auth Context ----
const AuthContext = createContext();

function useAuth() {
  return useContext(AuthContext);
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    setUser({ username: "DemoUser", email });
    return { ok: true };
  };

  const signup = (username, email, password) => {
    setUser({ username, email });
    return { ok: true };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// ---- Navbar ----
function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between text-white">
        <Link to="/" className="font-extrabold text-xl tracking-wide">
          ✍️ MyBlog
        </Link>
        <div className="space-x-6 flex items-center font-medium">
          {!user ? (
            <>
              <Link to="/signin" className="hover:underline">
                Sign In
              </Link>
              <Link
                to="/signup"
                className="bg-white text-blue-700 px-4 py-2 rounded shadow hover:bg-gray-100 transition"
              >
                Get Started
              </Link>
            </>
          ) : (
            <>
              <Link to="/posts" className="hover:underline">
                Posts
              </Link>
              <Link to="/add" className="hover:underline">
                Write a Post
              </Link>
              <button
                onClick={logout}
                className="bg-red-500 px-3 py-1 rounded shadow hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

// ---- Protected Route ----
function Protected({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/signin" replace />;
  return children;
}

// ---- Home Page ----
function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="text-center py-20 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
        <h1 className="text-4xl font-extrabold mb-4">
          Welcome to <span className="underline">MyBlog</span>
        </h1>
        <p className="text-lg max-w-2xl mx-auto mb-6">
          Share your thoughts, explore ideas, and connect with writers around
          the world.
        </p>
        <Link
          to="/signup"
          className="bg-white text-purple-600 font-semibold px-6 py-3 rounded shadow hover:bg-gray-200 transition"
        >
          Start Writing Today
        </Link>
      </section>
      <section className="max-w-6xl mx-auto py-12 px-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Featured Posts</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              id: 1,
              title: "The Future of Web Development",
              content: "Explore the latest trends shaping the digital world.",
              author: "Alice",
              date: "2025-09-01",
            },
            {
              id: 2,
              title: "Why Blogging Still Matters",
              content: "In the age of social media, blogs hold a special place.",
              author: "Bob",
              date: "2025-09-02",
            },
            {
              id: 3,
              title: "Minimalism in Tech",
              content: "How simplifying tools can improve your workflow.",
              author: "Carol",
              date: "2025-09-05",
            },
          ].map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}

// ---- Auth Pages ----
function Signin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handle = (e) => {
    e.preventDefault();
    const res = login(email, password);
    if (res.ok) navigate("/posts");
    else setError("Invalid credentials");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <form
        onSubmit={handle}
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md space-y-5"
      >
        <h2 className="text-2xl font-bold text-center text-gray-700">
          Welcome Back 👋
        </h2>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
          placeholder="Email"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
          placeholder="Password"
        />
        {error && <div className="text-red-500 text-sm">{error}</div>}
        <button className="w-full bg-blue-600 text-white p-3 rounded font-medium hover:bg-blue-700 transition">
          Sign In
        </button>
      </form>
    </div>
  );
}

function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handle = (e) => {
    e.preventDefault();
    const res = signup(username, email, password);
    if (res.ok) navigate("/posts");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <form
        onSubmit={handle}
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md space-y-5"
      >
        <h2 className="text-2xl font-bold text-center text-gray-700">
          Create an Account 🚀
        </h2>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 border rounded focus:ring-2 focus:ring-purple-500"
          placeholder="Username"
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 border rounded focus:ring-2 focus:ring-purple-500"
          placeholder="Email"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 border rounded focus:ring-2 focus:ring-purple-500"
          placeholder="Password"
        />
        <button className="w-full bg-purple-600 text-white p-3 rounded font-medium hover:bg-purple-700 transition">
          Sign Up
        </button>
      </form>
    </div>
  );
}

// ---- Posts ----
function Posts() {
  const samplePosts = [
    {
      id: 1,
      title: "Mastering React in 2025",
      content:
        "React continues to evolve. Learn how to build modern apps with hooks and context.",
      author: "Alice",
      date: "2025-09-01",
    },
    {
      id: 2,
      title: "The Rise of AI Blogging",
      content:
        "Artificial intelligence is shaping how we consume and create content.",
      author: "Bob",
      date: "2025-09-05",
    },
    {
      id: 3,
      title: "UI/UX Trends to Watch",
      content: "Minimalism, dark mode, and micro-interactions are leading the way.",
      author: "Carol",
      date: "2025-09-06",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-6">
      <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
        All Posts 📰
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {samplePosts.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
    </div>
  );
}

function PostCard({ post }) {
  return (
    <article className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 flex flex-col justify-between">
      <div>
        <h3 className="font-bold text-lg mb-2 text-gray-800">{post.title}</h3>
        <p className="text-gray-600 text-sm mb-3">{post.content}</p>
      </div>
      <div className="flex items-center justify-between text-xs text-gray-500 mt-4">
        <span>By {post.author}</span>
        <span>{new Date(post.date).toLocaleDateString()}</span>
      </div>
    </article>
  );
}

// ---- Add Post ----
function AddPost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handle = (e) => {
    e.preventDefault();
    alert(`New Post Created: ${title}`);
    navigate("/posts");
  };

  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center py-12 px-6">
      <form
        onSubmit={handle}
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-2xl space-y-5"
      >
        <h2 className="text-2xl font-bold mb-4 text-gray-700">
          ✍️ Write a New Post
        </h2>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 border rounded focus:ring-2 focus:ring-indigo-500"
          placeholder="Post Title"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-3 border rounded h-40 focus:ring-2 focus:ring-indigo-500"
          placeholder="Write your content..."
        />
        <button className="bg-indigo-600 text-white px-6 py-3 rounded font-medium hover:bg-indigo-700 transition">
          Publish Post
        </button>
      </form>
    </div>
  );
}

// ---- App Wrapper ----
function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/posts" element={<Protected><Posts /></Protected>} />
          <Route path="/add" element={<Protected><AddPost /></Protected>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;


