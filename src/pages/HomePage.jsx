import "./HomePage.css"
import Post from "../components/Post"
import { useState, useEffect } from 'react'
import { Link } from "react-router-dom"

export default function MainPage() {
  const [isFocused, setIsFocused] = useState(false)
  const [value, setValue] = useState("")

  return (
    <section className="main-page-section">
      <input
        className="search-bar"
        type='text'
        placeholder={isFocused ? "" : "Search"}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />

      <div className="post-order-div">
        Ordered by 
        <button className="post-order-button">
          Upvote
        </button>

        <button className="post-order-button">
          Newest
        </button>
      </div>

      <div className="post-card-section">
        <Link to="/post/1" className="post-card-link">
          <Post />
        </Link>
        <Post />
      </div>
    </section>
  )
}