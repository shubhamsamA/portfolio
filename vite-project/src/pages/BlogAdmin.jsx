import { useState } from "react";

export default function BlogAdmin() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);

  // Simple hardcoded authentication
  const handleLogin = (e) => {
    e.preventDefault();
    if (password === "mysecretblogpass") { // Replace with environment variable in production
      setAuthenticated(true);
    } else {
      alert("Unauthorized");
    }
  };

  const handlePost = () => {
    // Logic to save to your database/backend
    console.log("Posting:", { title, content });
    alert("Blog posted (Check console for now)");
  };

  if (!authenticated) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white text-black p-6">
        <h1 className="text-3xl mb-6">Admin Login</h1>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="password"
            placeholder="Enter Admin Password"
            className="p-3 bg-gray-100 border border-gray-300 rounded-lg text-black"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="bg-black text-white px-6 py-2 rounded-full font-bold hover:bg-gray-800 transition-colors">
            Unlock
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-10 bg-white text-black min-h-screen">
      <h1 className="text-4xl font-bold mb-8">Write a New Blog</h1>
      <div className="flex flex-col gap-6">
        <input
          className="p-4 bg-gray-100 border border-gray-300 rounded-lg text-black placeholder-gray-500"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="p-4 bg-gray-100 border border-gray-300 rounded-lg h-64 text-black placeholder-gray-500"
          placeholder="Content (Markdown supported)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button
          onClick={handlePost}
          className="bg-black text-white hover:bg-gray-800 py-3 rounded-full font-bold transition-colors"
        >
          Publish Post
        </button>
      </div>
    </div>
  );
}
