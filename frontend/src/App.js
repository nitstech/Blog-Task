import { useState, useEffect } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

 
  const handleLogin = async () => {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    setToken(data.token);
    alert("Login Successful");
  };


  const createPost = async () => {
    const res = await fetch("http://localhost:5000/api/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({
        title,
        content,
        status: "published",
      }),
    });

    const data = await res.json();
    console.log(data);
    alert("Post Created");
  };


  const getPosts = async () => {
    const res = await fetch("http://localhost:5000/api/posts", {
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    const data = await res.json();
    setPosts(data);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Blog App</h1>

      {/* LOGIN */}
      <h2>Login</h2>
      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <button onClick={handleLogin}>Login</button>

      <hr />

      {/* CREATE POST */}
      <h2>Create Post</h2>
      <input
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />
      <textarea
        placeholder="Content"
        onChange={(e) => setContent(e.target.value)}
      />
      <br />
      <button onClick={createPost}>Create</button>

      <hr />

      {/* VIEW POSTS */}
      <h2>Posts</h2>
      <button onClick={getPosts}>Load Posts</button>

      {posts.map((p, i) => (
        <div key={i} style={{ border: "1px solid black", margin: 10 }}>
          <h3>{p.title}</h3>
          <p>{p.content}</p>
        </div>
      ))}
    </div>
  );
}

export default App;