import "./PostPage.css"
import { useState, useEffect } from 'react'
import { useParams } from "react-router-dom"
import arrowEmpty from "/upvote-empty.png"
import arrowFilled from "/upvote-filled.png"
import test_img from "../test_data/dental_insurance_screenshot.png"

export default function PostPage() {
  const { id } = useParams();
  const [isLiked, setIsLiked] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState('')
  const post_example = {
    "title": "Campus Smiles vs Family Dental - Worth the Switch?",
    "description": "Is Duke's dental insurance actually worth getting? I saw Campus Smiles is $0 with their plan but I already have dental coverage through my family. Has anyone used the on-campus dental office? Trying to decide before enrollment closes.",
    "image_url": "",
    "upvote": 2
  }
  const comment_examples = ["Campus Smiles is legit! Super convenient location and they do great work. If you're already covered by family insurance though, you might not need both. Check if your family plan works with any Durham dentists first.",
    "The convenience factor is HUGE. I can literally walk from class to get a cleaning. Campus Smiles staff is really nice too. Even if you have other coverage, having the on-campus option for emergencies is clutch.",
    "I kept my family dental and just pay out-of-pocket when needed at Campus Smiles. Their prices aren't bad even without the insurance. Depends on how often you actually go to the dentist - I only go twice a year."
  ]

  const handleUpvote = () => {
    setIsLiked(prev => !prev);
  }

  const commentElements = comment_examples.map(comment => (
    <li key={comment}>
      {comment}
    </li>
  ))

  const handleCancel = () => {
    setValue("")
    setIsFocused(false)
  }

  const handleSubmit = async () => {

  }

  return (
    <section className="post-section">
      <div className="post-content-section">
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
                onClick={handleSubmit}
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