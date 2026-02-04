import './PostCard.css';

function PostCard({ title, body }) {
  return (
    <article className="post-card">
      <h2 className="post-card_title">{title}</h2>
      <p className="post-card_body">{body}</p>
    </article>
  );
}

export default PostCard;
