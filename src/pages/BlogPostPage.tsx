import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import AdvisorBand from '../components/AdvisorBand';
import PageHero from '../components/PageHero';
import { POSTS, readingMinutes, type Post } from '../data/posts';
import { usePageMeta } from '../hooks/usePageMeta';
import { ROUTES } from '../lib/routes';
import NotFoundPage from './NotFoundPage';

export default function BlogPostPage() {
  const { slug } = useParams();
  const index = POSTS.findIndex((post) => post.slug === slug);
  return index === -1 ? <NotFoundPage /> : <Article post={POSTS[index]} next={POSTS[(index + 1) % POSTS.length]} />;
}

function Article({ post, next }: { post: Post; next: Post }) {
  usePageMeta(post.title, post.excerpt);
  return (
    <>
      <article>
        <PageHero title={post.title} lead={post.excerpt}>
          <p className="page-hero__meta">{post.category}, {readingMinutes(post)} min read</p>
        </PageHero>
        <div className="container article prose">
          {post.sections.map(({ heading, text }) => (
            <section key={heading}><h2>{heading}</h2><p>{text}</p></section>
          ))}
        </div>
      </article>
      <nav className="container article article__nav" aria-label="More articles">
        <Link to={ROUTES.blogs} className="text-link"><ArrowLeft size={18} aria-hidden="true" /> All blogs</Link>
        <Link to={`${ROUTES.blogs}/${next.slug}`} className="text-link">Next: {next.title} <ArrowRight size={18} aria-hidden="true" /></Link>
      </nav>
      <AdvisorBand />
    </>
  );
}
