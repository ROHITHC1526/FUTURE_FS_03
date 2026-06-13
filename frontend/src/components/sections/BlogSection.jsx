import { BLOG_POSTS } from '../../utils/constants';
import { Link } from 'react-router-dom';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import SectionReveal from '../ui/SectionReveal';

/**
 * TITAN FITNESS — Blog Preview Section (3 latest posts)
 */
export default function BlogSection() {
  return (
    <section className="section-padding bg-gray-900 noise-overlay">
      <div className="container-titan">
        <SectionReveal>
          <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver text-center mb-4">
            Latest Articles
          </p>
          <h2 className="section-title">BLOG</h2>
          <p className="section-subtitle">
            Expert insights on training, nutrition, and the science of body transformation.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post, index) => (
            <SectionReveal key={post.id} delay={index * 0.1}>
              <Card className="overflow-hidden group cursor-pointer h-full flex flex-col">
                {/* Image Placeholder */}
                <div className="h-48 bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center overflow-hidden">
                  <span className="font-display text-6xl text-gray-600 group-hover:scale-110 transition-transform duration-500">
                    {post.category === 'Training' ? '🏋️' : '🥗'}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="silver">{post.category}</Badge>
                    <span className="text-gray-500 text-xs">{post.readTime}</span>
                  </div>

                  <h3 className="font-heading text-lg font-bold uppercase tracking-wider text-white mb-2 group-hover:text-titan-silver transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-4">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-600/30">
                    <span className="text-gray-500 text-xs">{post.date}</span>
                    <span className="font-heading text-xs uppercase tracking-wider text-titan-silver group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                      Read More →
                    </span>
                  </div>
                </div>
              </Card>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={0.3}>
          <div className="text-center mt-10">
            <Link to="/blog" className="btn-outline">
              View All Articles
            </Link>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
