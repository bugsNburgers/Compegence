import { useParams } from 'react-router';
import { useEffect, useState } from 'react';

export default function PostDetails() {
  const { postId } = useParams();

  const [post, setPost] = useState(null);
  const [author, setAuthor] = useState(null);
  const [comments, setComment] = useState([]);
  const [error,setError] = useState([]);

  useEffect(() => {
    async function loadPost() {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${postId}`
      );

      if (response.status === 404)
      { setError({postId, message : 'post not found'});
       return;
      }

      if(!response.ok){
        throw new Error('couldnt load this post')
      }
      const data = await response.json();
      setPost(data);

      const authrResp = await fetch(
        `https://jsonplaceholder.typicode.com/users/${data.userId}`
      );
      const authrData = await authrResp.json();
      setAuthor(authrData);
    }

    loadPost();
    async function loadComments() {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${postId}/comments`
      );
      const data = await response.json();
      setComment(data);
    }

    loadComments();
  }, [postId]);

  if (!post) {
    return <p> Loading post.... </p>;
  }

  return (
    <main>
      <h1> {post.title} </h1>
      <p> {post.body} </p>
      {author && (
        <section>
          <h2> About the Author </h2>
          <p> {author.name} </p>
          <p> {author.email} </p>
        </section>
      )}
      <section>
        <h2> comments </h2>
        {comments.map((comment) => (
          <article key={comment.id}>
            <h3> {comment.name} </h3>
            <p> {comment.body} </p>
          </article>
        ))}
      </section>
    </main>
  );
}
