import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { POSTS, readingMinutes } from '../data/posts';
import { usePageMeta } from '../hooks/usePageMeta';
import { ROUTES } from '../lib/routes';

export default function BlogsPage() {
  usePageMeta('Blogs', 'Practical advice on switching careers, choosing a course and preparing for software interviews.');
  return (
    <>
      <PageHero title="Blogs" lead="Practical advice on switching careers, choosing a course and preparing for interviews." />
      <section className="section section--tight" aria-label="Articles">
        <ul className="container posts">
          {POSTS.map((post) => (
            <li key={post.slug} className="reveal">
              <p className="muted">{post.category}, {readingMinutes(post)} min read</p>
              <div>
                <h2><Link to={`${ROUTES.blogs}/${post.slug}`}>{post.title}</Link></h2>
                <p className="muted">{post.excerpt}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
