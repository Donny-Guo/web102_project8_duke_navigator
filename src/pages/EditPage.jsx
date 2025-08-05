import "./EditPage.css"
import { useParams } from "react-router-dom"
import supabase from "../utils/client"
import { useState, useEffect } from 'react'

export default function EditPage() {
  const { id } = useParams()
  const [post, setPost] = useState({ "title": "", "description": "", "imageURL": ""})

  useEffect(() => {
    const fetchPost = async () => {
      const { data, error } = await supabase
        .from('posts')
        .select()
        .eq('id', id)
      setPost({
        title: data[0].title,
        description: data[0].description,
        imageURL: data[0].image_url
      })
    }
    fetchPost()
  }, [])

  const handleChange = (e) => {
    setPost(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleCreate = async () => {
    await supabase
      .from('posts')
      .update({
        title: post.title,
        description: post.description,
        image_url: post.imageURL
      })
      .eq('id', id)
    window.location = "/"
  }

  return (
    <section className="edit-post-section">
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
        className="update-post-button"
        onClick={handleCreate}
      >
        Create Post
      </button>
    </section>
  )
}