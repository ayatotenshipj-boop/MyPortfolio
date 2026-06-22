import { posts, emptyMessage } from '../../data/blog'
import Badge from '../ui/Badge'
import ScrollReveal from '../ui/ScrollReveal'
import './sections.css'
import './Blog.css'

export default function Blog() {
  return (
    <section className="section" id="blog">
      <ScrollReveal>
        <p className="section__index">05 — blog / writeups</p>
        <h2 className="section__title">Registros</h2>
      </ScrollReveal>

      {posts.length === 0 ? (
        <ScrollReveal>
          <div className="blog__empty">
            <span className="blog__cursor" />
            <p>{emptyMessage}</p>
          </div>
        </ScrollReveal>
      ) : (
        <div className="blog__grid">
          {posts.map((post, i) => (
            <ScrollReveal key={post.title} delay={0.1 * i}>
              <a className="blog__card" href={post.link}>
                <span className="blog__date">{post.date}</span>
                <h3 className="blog__title">{post.title}</h3>
                <div className="blog__tags">
                  {post.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      )}
    </section>
  )
}
