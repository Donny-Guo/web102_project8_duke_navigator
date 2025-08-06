import "./HomePage.css"
import Post from "../components/Post"
import { useState, useEffect, useRef } from 'react'
import { Link } from "react-router-dom"
import supabase from "../utils/client"
import clearIcon from "/clear.png"

export default function MainPage() {
  const inputRef = useRef(null)
  const [isFocused, setIsFocused] = useState(false)
  const [value, setValue] = useState("")
  const [postData, setPostData] = useState([])

  console.log('postData', postData)
  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from('posts')
        .select()
      setPostData(data)
    }
    fetchData();
  }, [])

  const filteredPosts = value.length > 0 ? (
    postData.filter(post => post.title.toLowerCase().includes(value.toLowerCase()))
  ) : postData;

  const postCardElements = filteredPosts.length > 0 ? (
    filteredPosts.map((post) => (
      <Link
        to={`/post/${post.id}`}
        className="post-card-link"
        key={post.id}
      >
        <Post key={post.id} {...post} />
      </Link>
    ))
  ) : null;

  const sortByUpvote = () => {
    setPostData([...postData]
      .sort((a, b) => b.upvote - a.upvote)
    )
  }

  const sortByNewest = () => {
    setPostData([...postData].sort((a, b) => new Date(b['created_at']) - new Date(a['created_at'])))
  }

  return (
    <section className="main-page-section">
      <div className="search-bar-section">
        <input
          className="search-bar"
          type='text'
          ref={inputRef}
          placeholder={isFocused ? "" : "Search"}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        {value.length > 0 &&
          <button
            className="clear-button"
            onClick={() => {
              setValue("")
              inputRef.current?.focus()
            }}
          >
            <img src={clearIcon} className="clear-icon" />
          </button>
        }


      </div>

      <div className="post-order-div">
        Ordered by
        <button
          className="post-order-by-upvote-button"
          onClick={sortByUpvote}
        >
          Upvote
        </button>

        <button
          className="post-order-by-newest-button"
          onClick={sortByNewest}
        >
          Newest
        </button>
      </div>

      <div className="post-card-section">
        {postCardElements}
      </div>
    </section>
  )
}