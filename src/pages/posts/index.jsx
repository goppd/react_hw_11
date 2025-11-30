import { Link, useNavigate } from 'react-router-dom'
import styles from './styles.module.css'

const posts = [
  { id: 1, title: 'First post' },
  { id: 2, title: 'Second post' },
  { id: 3, title: 'Third post' },
]

function Posts() {
  const navigate = useNavigate()

  return (
    <div className={styles.listOfPost}>
      <h1>List of posts</h1>

      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={`/posts/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>

      <button className={styles.btn} onClick={() => navigate('/')}>
        Back
      </button>
    </div>
  )
}

export default Posts
