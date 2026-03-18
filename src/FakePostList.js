import React, { useEffect, useState } from "react";
import axios from "axios";

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const fetchData = () => {
    axios.get("https://dummyjson.com/posts")
      .then((res) => {
        setPosts(res.data.posts);
        setFiltered(res.data.posts);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filterPosts = (userId) => {
    if (userId === "all") {
      setFiltered(posts);
    } else {
      setFiltered(posts.filter(p => p.userId === Number(userId)));
    }
  };

  return (
    <div>
      <h2>Fake API Posts</h2>

      <button onClick={fetchData}>Refresh</button>

      <br /><br />

      <select onChange={(e) => filterPosts(e.target.value)}>
        <option value="all">All</option>
        <option value="1">User 1</option>
        <option value="2">User 2</option>
      </select>

      {filtered.map((p) => (
        <p key={p.id}>
          <b>{p.title}</b><br />
          {p.body}
        </p>
      ))}
    </div>
  );
}

export default FakePostList;