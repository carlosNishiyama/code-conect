import { Avatar } from "../Avatar";
import Image from "next/image";
import './CardPost.css'
import Link from "next/link";

export const CardPost = ({ post }) => {

    return (
        <Link href={`/posts/${post.slug}`} className="card-link">
            <article className="card">
                <header className="header">
                    <figure>
                        <Image src={post.cover} alt={post.title} width={438} height={133} />
                    </figure>
                </header>
                <section>
                    <h2>{post.title}</h2>
                    <p>{post.body}</p>
                </section>
                <footer>
                    <Avatar imagSrc={post.author.avatar}
                            name={post.author.name}
                    />
                </footer>

            </article>

        </Link>
    );
}