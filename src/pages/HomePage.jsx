import "./HomePage.css"
import Post from "../components/Post"
import { useState, useEffect } from 'react'
import { Link } from "react-router-dom"
import supabase from "../utils/client"

export default function MainPage() {
  const [isFocused, setIsFocused] = useState(false)
  const [value, setValue] = useState("")
  const [postData, setPostData] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from('posts')
        .select()
      setPostData(data)
    }
    fetchData();
  }, [])

  const postCardElements = postData.length > 0 ? (
    postData.map((post) => (
      <Link 
        to={`/post/${post.id}`} 
        className="post-card-link"
        key={post.id}
      >
        <Post key={post.id} {...post} />
      </Link>
    ))
  ) : null;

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
        {postCardElements}
      </div>
    </section>
  )
}