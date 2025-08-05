import "./EditPage.css"
import { useParams } from "react-router-dom"
import supabase from "../utils/client"
import { useState, useEffect } from 'react'

export default function EditPage() {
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