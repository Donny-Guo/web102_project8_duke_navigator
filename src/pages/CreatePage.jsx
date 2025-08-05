import "./CreatePage.css"
import { useState } from "react"
import supabase from "../utils/client"

export default function CreatePage() {
  const [post, setPost] = useState({title: "", "description": "", imageURL: ""})

  const handleChange = (e) => {
    console.log('event:', e)
    setPost({
      ...post,
      [e.target.name]: e.target.value
    })
  }

  const handleCreate = async () => {
    const { data, error } = await supabase
      .from('posts')
      .insert({
        title: post.title,
        description: post.description,
        image_url: post.imageURL
       })
      .select()
    window.location = "/"
  }

  return (
    <section className="create-post-section">

      <input 
        className="post-title-input"
        type='text'
        placeholder="Title"
        value={post.title}
        name='title'
        onChange={handleChange}
      />


      <textarea 
        className="post-description-input"
        placeholder="Content (Optional)"
        name='description'
        value={post.description}
        onChange={handleChange}
      />

      <input 
        className="post-image-url-input"
        type='text'
        placeholder="Image URL (Optional)"
        name="imageURL"
        value={post.imageURL}
        onChange={handleChange}
      />

      <button
        className="create-post-button"
        onClick={handleCreate}
      >
        Create Post
      </button>
    </section>
  )
}