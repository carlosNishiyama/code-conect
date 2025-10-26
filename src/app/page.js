import { CardPost } from "@/components/CardPost"
import logger from "@/log"
import Link from "next/link"

async function getAllPosts(page) {
  const response = await fetch(`http://localhost:3042/posts?_page=${page}&_per_page=6`, { cache: 'no-store' })
  if (!response.ok) {
    logger.error(`Failed to fetch posts: ${response.status} ${response.statusText} ${response.url}`)
  }
  return response.json()
}

export default async function Home({ searchParams }) {
  const currentPage = searchParams?.page
  const { data: posts, prev, next } = await getAllPosts(currentPage)
  return (
    <div className="page-layout">
      <main className="posts-grid">
        {posts.map(post => <CardPost key={post.id} post={post} />)}
      </main>
      <footer className="pagination">
        {prev && <Link href={`/?page=${prev}`} className="buttons">Página anterior</Link>}
        {next && <Link href={`/?page=${next}`} className="buttons">Próxima página</Link>}
      </footer>
    </div>
  )
}
