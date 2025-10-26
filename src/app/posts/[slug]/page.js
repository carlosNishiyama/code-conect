import { CardPost } from "@/components/CardPost"
import logger from "@/log"
import { remark } from 'remark';
import html from 'remark-html';
import "./page.css"
import DOMPurify from 'isomorphic-dompurify';

async function getPostSlug(slug) {
  const response = await fetch(`http://localhost:3042/posts?slug=${slug}`, { cache: 'no-store' })
  if (!response.ok) {
    logger.error(`Failed to fetch post: ${response.status} ${response.statusText} ${response.url}`)
  }
  const data = await response.json()
  if (data.length == 0) {
    return {}
  }
  const post = data[0]

  const processedContent = await remark()
    .use(html)
    .process(post.markdown);
  const contentHtml = DOMPurify.sanitize(processedContent.toString());
    post.markdown = contentHtml;

  return post
}
const PagePost = async ({ params }) => {
  const { slug } = params
  const post = await getPostSlug(slug);
  if (!post) {
    return <h1>Post não encontrado</h1>
  }
  return (
    <div className="detalhes">
      <CardPost key={post.id} post={post} />
       <h2>Codigo:</h2>
      <div className="markdonw">
        <div dangerouslySetInnerHTML={{ __html: post.markdown }} />
      </div>
    </div>
  )
}

export default PagePost;