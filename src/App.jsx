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
  const query = search.trim().toLowerCase();
  const matchingPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(query)
  );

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

      {matchingPosts.map((post) => {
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
