import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { usePostsStore } from './postsStore.js';

export default function App() {
  const posts = usePostsStore((state) => state.posts);
  const setposts = usePostsStore((state) => state.setPosts);
  const [users, setusers] = useState([]);

  useEffect(() => {
    async function loadposts() {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts'
      );
      const apiposts = await response.json();
      setposts(apiposts);
    }

    loadposts();

    async function loadusers() {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users'
      );
      const apiusers = await response.json();
      setusers(apiusers);
    }

    loadusers();
  }, []);

  const [search, setSearch] = useState('');
  const [sortOrder,setSortOrder] = useState('default');
  const [authId, setAuthId] = useState('');
  const query = search.trim().toLowerCase();
  const matchingPosts = posts.filter((post) => {
    const author = users.find((user) => user.id === post.userId);

    return (
      post.title.toLowerCase().includes(query) ||
      post.body.toLowerCase().includes(query) ||
      author?.name.toLowerCase().includes(query)
    );
  });

  const visiblePosts = matchingPosts.filter(
    (post) => authId === '' || post.userId === Number(authId)
  );
  if (sortOrder === 'asc') {
    visiblePosts.sort((a,b) => a.title.localeCompare(b.title));
  }
  else if (sortOrder === 'desc'){
    visiblePosts.sort((a,b) => b.title.localeCompare(a.title));
  }

  return (
    <main>
      <h1>Posts</h1>
      <label>
        Search by title
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </label>
      <label>
        Filter by Author:  
        <select value={authId} onChange={(e) => setAuthId(e.target.value)}>
          <option value=""> All Authors </option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {' '}
              {user.name}{' '}
            </option>
          ))}
        </select>
      </label>
      <label> 
        Sort by title:
        <select value={sortOrder} onChange = {(e) => setSortOrder(e.target.value)}>
          <option value = 'default'> Default order </option>
          <option value = 'asc' > A-Z </option>
          <option value = 'desc' > Z-A </option>
        </select>
      </label>


      {visiblePosts.map((post) => {
        const author = users.find((user) => user.id === post.userId);

        return (
          <article key={post.id}>
            <h2>
              {' '}
              <Link to={`/posts/${post.id}`}> {post.title} </Link>{' '}
            </h2>
            <p> by {author?.name ?? 'no author'} </p>
            <p> {post.body} </p>
          </article>
        );
      })}
    </main>
  );
}
