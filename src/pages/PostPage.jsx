import "./PostPage.css"
import { useState, useEffect } from 'react'
import { useParams, Link } from "react-router-dom"
import arrowEmpty from "/upvote-empty.png"
import arrowFilled from "/upvote-filled.png"
import editIcon from "/edit.png"
import deleteIcon from "/delete.png"
import supabase from "../utils/client"

export default function PostPage() {
  const { id } = useParams();
  const [isLiked, setIsLiked] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState('')
  const [postData, setPostData] = useState({})
  const [commentData, setCommentData] = useState([])

  useEffect(() => {
    const fetchPostData = async () => {
      const { data, error } = await supabase
        .from("posts")
        .select()
        .eq('id', id)
      setPostData(data[0])
    }

    const fetchCommentData = async () => {
      const { data, error } = await supabase
        .from("comments")
        .select()
        .eq('comment_on_id', id)
      setCommentData(data)
    }
    fetchPostData()
    fetchCommentData()
  }, [])

  const handleUpvote = async () => {
    await supabase
      .from('posts')
      .update({ upvote: postData.upvote + 1 })
      .eq('id', id)
    setIsLiked(true);
    setPostData(prev => ({
      ...prev,
      "upvote": prev.upvote + 1
    }))
  }

  const commentElements = commentData.map(comment => (
    <li key={comment.comment_id}>
      {comment.content}
    </li>
  ))

  const handleCancel = () => {
    setValue("")
    setIsFocused(false)
  }

  const handleSubmitComment = async () => {
    if (value.length > 0) {
      await supabase
        .from('comments')
        .insert({
          content: value,
          comment_on_id: Number(id)
        })
        .select()
    }
    // reload the current page
    window.location.reload();
  }

  const deletePost = async () => {
    if (confirm("Are you sure you want to delete this post?")) {
      await supabase
        .from('posts')
        .delete()
        .eq('id', id)
      await supabase
        .from('comments')
        .delete()
        .eq('comment_on_id', id)
      // go back to home page
      window.location = "/"
    }
  }

  return (
    <section className="post-section">
      <div className="post-content-section">
        <div className="post-title">
          {postData.title}
        </div>

        <div className="post-description">
          {postData.description}
        </div>

        <div className="post-image-container">
          {postData.image_url &&
            <img className="post-image" src={postData.image_url} alt="post image" />
          }
          
        </div>

        <div className="post-upvote">
          <div className="upvote-section">
            <button className="upvote-button" onClick={handleUpvote}>
              <img src={isLiked ? arrowFilled : arrowEmpty} className="upvote-arrow" />
            </button>
            {postData.upvote}
          </div>

          <div>
            <Link
              className="edit-button"
              to={`/edit/${id}`}
            >
              <img src={editIcon} className="edit-icon" />
            </Link>

            <button
              className="delete-button"
              onClick={deletePost}
            >
              <img src={deleteIcon} className="delete-icon" />
            </button>
          </div>

        </div>
      </div>


      <div className="post-comment-section">
        <div className="comment-section-title">
          Comments
        </div>

        <div className="add-comment-section">
          <input
            type='text'
            className="comment-input"
            placeholder={isFocused ? "" : "Add a comment..."}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => {
              if (value.trim() === '') {
                setIsFocused(false)
              }
            }}
          />
          {isFocused && (
            <div className="comment-buttons-div">
              <button
                onClick={handleCancel}
                className="cancel-button"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmitComment}
                className="submit-button"
              >
                Comment
              </button>
            </div>
          )}

        </div>

        <ul className="comment-section-content">
          {commentElements}
        </ul>
      </div>
    </section>
  )
}