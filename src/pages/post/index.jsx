import { useParams, useNavigate } from 'react-router-dom'
import styles from './styles.module.css'

const posts = [
  { id: 1, title: 'First post', text: 'Text of the first post' },
  { id: 2, title: 'Second post', text: 'Text of the second post' },
  { id: 3, title: 'Third post', text: 'Text of the third post' },
]

function Post() {
  const { id } = useParams()
  const navigate = useNavigate()

  const post = posts.find((p) => p.id === Number(id))

  return (
    <div className={styles.post}>
      <h1>{post?.title}</h1>
      <p>{post?.text}</p>

      <button className={styles.btnPost} onClick={() => navigate(-1)}>
        Back
      </button>
    </div>
  )
}

export default Post
