import "./CreatePage.css"

export default function CreatePage() {
  return (
    <section className="create-post-section">

      <input 
        className="post-title-input"
        type='text'
        placeholder="Title"
      />


      <textarea 
        className="post-description-input"
        placeholder="Content (Optional)"
      />

      <input 
        className="post-image-url-input"
        type='text'
        placeholder="Image URL (Optional)"
      />

      <button
        className="create-post-button"
      >
        Create Post
      </button>
    </section>
  )
}