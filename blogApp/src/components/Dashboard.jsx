// src/pages/Dashboard.jsx
import React, { useState } from "react";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("posts");
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: "John Doe",
      caption: "Exploring the mountains today 🏔️",
      image:
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=500&fit=crop",
      date: "Sep 8, 2025",
    },
    {
      id: 2,
      author: "Jane Smith",
      caption: "My new blog project is live 🚀🔥",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=500&fit=crop",
      date: "Sep 7, 2025",
    },
    {
      id: 3,
      author: "Alex Carter",
      caption: "Coffee + coding = perfect day ☕💻",
      image:
        "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&h=500&fit=crop",
      date: "Sep 6, 2025",
    },
  ]);

  const [newCaption, setNewCaption] = useState("");
  const [newImage, setNewImage] = useState("");

  const handleAddPost = (e) => {
    e.preventDefault();
    if (!newCaption || !newImage) return alert("Please add caption and image!");
    const newPost = {
      id: posts.length + 1,
      author: "You",
      caption: newCaption,
      image: URL.createObjectURL(newImage),
      date: new Date().toDateString(),
    };
    setPosts([newPost, ...posts]);
    setNewCaption("");
    setNewImage("");
    setActiveTab("posts");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Navbar */}
      <nav className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold">MyBlog Dashboard</h1>
        <div className="flex gap-6">
          <button
            onClick={() => setActiveTab("posts")}
            className={`hover:text-yellow-300 ${
              activeTab === "posts" ? "font-semibold underline" : ""
            }`}
          >
            All Posts
          </button>
          <button
            onClick={() => setActiveTab("add")}
            className={`hover:text-yellow-300 ${
              activeTab === "add" ? "font-semibold underline" : ""
            }`}
          >
            Add Post
          </button>
          <button className="hover:text-yellow-300">Logout</button>
        </div>
      </nav>

      {/* Content */}
      <main className="flex-1 p-6">
        {activeTab === "posts" && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition"
              >
                <img
                  src={post.image}
                  alt="post"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-bold text-lg">{post.author}</h3>
                  <p className="text-gray-600 mt-1">{post.caption}</p>
                  <p className="text-sm text-gray-400 mt-2">{post.date}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "add" && (
          <form
            onSubmit={handleAddPost}
            className="max-w-lg mx-auto bg-white p-6 rounded-2xl shadow-md"
          >
            <h2 className="text-xl font-bold mb-4">Create New Post</h2>
            <label className="block mb-3">
              <span className="text-gray-700">Upload Image</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setNewImage(e.target.files[0])}
                className="mt-2 block w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-indigo-600 file:text-white hover:file:bg-indigo-700"
              />
            </label>
            <label className="block mb-3">
              <span className="text-gray-700">Caption</span>
              <textarea
                value={newCaption}
                onChange={(e) => setNewCaption(e.target.value)}
                className="mt-2 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2"
                rows="3"
                placeholder="Write something amazing..."
              ></textarea>
            </label>
            <button
              type="submit"
              className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Post
            </button>
          </form>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
