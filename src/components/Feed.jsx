import React, { useState } from "react";
import userImg from "../images/user-3.png";
import postImage from "../images/post-image-3.png";
import img from "../images/post-image-4.png";

const Feed = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      name: "John Doe",
      title: "Frontend Developer",
      content: "Excited to start learning React + Tailwind!",
      img: userImg,
      postImage: postImage,
      likes: 0,
      comments: [],
      showCommentBox: false,
    },
    {
      id: 2,
      name: "Jane Smith",
      title: "UI/UX Designer",
      content: "Just posted a new Dribbble shot!",
      img: userImg,
      postImage: img,
      likes: 0,
      comments: [],
      showCommentBox: false,
    },
  ]);

  const [newPostText, setNewPostText] = useState("");

  const handlePost = () => {
    if (newPostText.trim() !== "") {
      const newPost = {
        id: posts.length + 1,
        name: "You",
        title: "Aspiring Developer",
        content: newPostText,
        img: userImg,
        postImage: null,
        likes: 0,
        comments: [],
        showCommentBox: false,
      };
      setPosts([newPost, ...posts]);
      setNewPostText("");
    }
  };

  const handleLike = (id) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  const toggleCommentBox = (id) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? { ...post, showCommentBox: !post.showCommentBox }
          : post
      )
    );
  };

  const handleAddComment = (id, text) => {
    if (text.trim() === "") return;
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              comments: [...post.comments, { text }],
              showCommentBox: true, // keep box open
            }
          : post
      )
    );
  };
return (
  <div className="max-w-2xl mx-auto bg-white p-4 rounded-xl shadow-md">
    {/* Create Post Box */}
    <div className="border-b pb-4 mb-4">
      <div className="flex items-start gap-3">
        <img src={userImg} alt="User" className="w-12 h-12 rounded-full object-cover" />
        <textarea
          className="w-full border border-gray-300 rounded-2xl p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          placeholder="Start a post"
          value={newPostText}
          onChange={(e) => setNewPostText(e.target.value)}
        />
      </div>
      <div className="flex justify-end mt-3">
        <button
          onClick={handlePost}
          className="bg-black-300 text-blue-600 hover:bg-blue-200 px-5 py-1.5 rounded-full text-sm font-medium hover:bg-blue-700 transition"
        >
          Post
        </button>
      </div>
    </div>

    {/* Posts Feed */}
    <div className="space-y-5">
      {posts.map((post) => (
        <div
          key={post.id}
          className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-lg transition"
        >
          {/* User Info */}
          <div className="flex items-center gap-3 mb-3">
            <img
              src={post.img}
              alt={post.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h4 className="font-semibold text-sm text-gray-900">{post.name}</h4>
              <p className="text-xs text-gray-500">{post.title}</p>
              <p className="text-[11px] text-gray-400">2h ago</p>
            </div>
          </div>

          {/* Post Text */}
          <p className="text-sm text-gray-800 leading-snug">{post.content}</p>

          {/* Post Image */}
          {post.postImage && (
            <img
              src={post.postImage}
              alt="Post"
              className="w-full rounded-lg mt-3 mb-1 object-cover max-h-80"
            />
          )}

          {/* Like & Comment Count */}
          <div className="flex justify-between items-center text-xs text-gray-300 mt-2">
            <span>👍 {post.likes} Likes</span>
            <span>{post.comments.length} Comments</span>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-around mt-2 border-t border-gray-200 pt-2">
            <button
              onClick={() => handleLike(post.id)}
              className="flex items-center gap-1 bg-white text-blue-600 border border-transparent px-4 py-1.5 rounded-md hover:bg-blue-50 transition"
            >
              👍 <span className="text-sm font-medium">Like</span>
            </button>
            <button
              onClick={() => toggleCommentBox(post.id)}
              className="flex items-center gap-1 bg-white text-blue-600 border border-transparent px-4 py-1.5 rounded-md hover:bg-blue-50 transition"
            >
              💬 <span className="text-sm font-medium text-blue-600  border-blue-600">Comment</span>
            </button>
            <button className="flex items-center gap-1 bg-white text-blue-600 border border-transparent px-4 py-1.5 rounded-md hover:bg-blue-50 transition">
              🔁 <span className="text-sm font-medium">Share</span>
            </button>
          </div>

          {/* Comment Box */}
          {post.showCommentBox && (
            <div className="mt-3">
              <input
                type="text"
                placeholder="Add a comment..."
                className="w-full border border-gray-300 rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-blue-400 outline-none"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleAddComment(post.id, e.target.value);
                    e.target.value = "";
                  }
                }}
              />
            </div>
          )}

          {/* Comments */}
          {post.comments.length > 0 && (
            <div className="mt-3 space-y-2 text-sm">
              {post.comments.map((c, i) => (
                <div key={i} className="flex items-start gap-2">
                  <img
                    src={userImg}
                    alt="comment-user"
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  <div className="bg-gray-100 px-3 py-1.5 rounded-xl text-gray-800">
                    {c.text}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
);

};
export default Feed;
