import "./Post.css"

export default function Post({created_at: createdAt, title, upvote}) {
  return (
    <div className="post-div">

      <div className="post-card-created-time">
        {createdAt}
      </div>

      <div className="post-card-title">
        {title}
      </div>
        
      <div className="post-card-upvote">
        {upvote} upvotes
      </div>
    </div>
  )
}