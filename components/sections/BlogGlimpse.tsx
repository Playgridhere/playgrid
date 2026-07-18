import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { BlogCard, FeaturedBlogCard } from "@/components/blog/BlogCard";
import type { BlogDoc } from "@/lib/models";

type CardBlog = Omit<BlogDoc, "body">;

export function BlogGlimpse({ blogs }: { blogs: CardBlog[] }) {
  if (!blogs || blogs.length === 0) return null;

  const [featured, ...rest] = blogs;
  const sideCards = rest.slice(0, 2);
  const rowCards = rest.slice(2, 5);

  return (
    <section id="blog" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            kicker="The Blog"
            title={
              <>
                Straight from <span className="text-accent">the desk.</span>
              </>
            }
            description="Long-form analysis, tactical breakdowns and the explainers that make every sport make sense."
          />
          <Button
            as="a"
            href="/blog"
            variant="secondary"
            size="md"
            className="hidden shrink-0 sm:inline-flex"
          >
            Read the blog
            <Icon name="ArrowUpRight" size={16} weight="bold" />
          </Button>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <FeaturedBlogCard blog={featured} />
          </div>
          {sideCards.length > 0 && (
            <div className="flex flex-col gap-4">
              {sideCards.map((b) => (
                <BlogCard key={b._id} blog={b} />
              ))}
            </div>
          )}
        </div>

        {rowCards.length > 0 && (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rowCards.map((b) => (
              <BlogCard key={b._id} blog={b} />
            ))}
          </div>
        )}

        <div className="mt-8 sm:hidden">
          <Button as="a" href="/blog" variant="secondary" size="md" className="w-full">
            Read the blog
            <Icon name="ArrowUpRight" size={16} weight="bold" />
          </Button>
        </div>
      </div>
    </section>
  );
}
