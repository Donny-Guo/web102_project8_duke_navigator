import "./Post.css"
import dayjs from "dayjs"
import relativeTime from 'dayjs/plugin/relativeTime'
dayjs.extend(relativeTime);
import upvoteIcon from "/upvote-empty.png"
import commentIcon from "/chat.png"

export default function Post({created_at: createdAt, title, upvote}) {
  return (
    <div className="post-div">

      <div className="post-card-created-time">
        {dayjs(createdAt).fromNow()}
      </div>

      <div className="post-card-title">
        {title}
      </div>
        
      <div className="post-card-upvote">
        <img src={upvoteIcon} className="upvote-icon"/>
        {upvote}
      </div>

    </div>
  )
}