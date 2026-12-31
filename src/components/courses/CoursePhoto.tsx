import Photo, { byName } from '../Photo';

const files = byName(import.meta.glob<string>('../../assets/courses/*', { eager: true, import: 'default', query: '?url' }));
const SIZES = '(min-width: 1180px) 270px, (min-width: 900px) 30vw, (min-width: 640px) 44vw, 78vw';

/** The photo of a course, cropped to 16:9. It sets the scene next to the title, so screen readers skip it. */
export default function CoursePhoto({ slug, sizes = SIZES, eager }: { slug: string; sizes?: string; eager?: boolean }) {
  return <Photo files={files} name={slug} widths={[400, 800]} fallback="jpg" sizes={sizes} height={225} alt="" className="course__photo" eager={eager} />;
}
