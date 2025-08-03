import "./PostPage.css"
import { useState, useEffect } from 'react'
import { useParams } from "react-router-dom"
import arrowEmpty from "/upvote-empty.png"
import arrowFilled from "/upvote-filled.png"
import test_img from "../test_data/dental_insurance_screenshot.png"

export default function PostPage() {
  const { id } = useParams();
  const [isLiked, setIsLiked] = useState(false);
  const post_example = {
    "title": "Campus Smiles vs Family Dental - Worth the Switch?",
    "description": "Is Duke's dental insurance actually worth getting? I saw Campus Smiles is $0 with their plan but I already have dental coverage through my family. Has anyone used the on-campus dental office? Trying to decide before enrollment closes.",
    "image_url": "",
    "upvote": 2
  }

  const handleUpvote = () => {
    setIsLiked(prev => !prev);
  }

  return (
    <section className="post-section">
      <div className="post-title">
        {post_example.title}
      </div>

      <div className="post-description">
        {post_example.description}
      </div>

      <div className="post-image-container">
        <img className="post-image" src={test_img} alt="post image" />
      </div>

      <div className="post-upvote">
        <button className="upvote-button" onClick={handleUpvote}>
          <img src={isLiked ? arrowFilled : arrowEmpty} className="upvote-arrow" />
        </button>
        {post_example.upvote}
      </div>

      <div className="post-comment-section">
        <div className="comment-section-title">
          Comments
        </div>
      </div>
    </section>
  )
}