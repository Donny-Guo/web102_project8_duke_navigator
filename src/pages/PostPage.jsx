import "./PostPage.css"
import { useParams } from "react-router-dom"

export default function PostPage() {
  const { id } = useParams();

  return (
    <section>
      This is post page
    </section>
  )
}