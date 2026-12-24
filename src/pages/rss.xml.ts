import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const reviews = await getCollection('reviews');
  reviews.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  return rss({
    title: 'STAYFOCUSED',
    description: 'Jerry Ho 的 app、書籍、音樂與器材心得。',
    site: context.site!,
    customData: '<language>zh-Hant-TW</language>',
    items: reviews.map((post) => ({
      title: post.data.title,
      description: post.data.summary,
      pubDate: post.data.date,
      link: `/reviews/${post.id}/`,
    })),
  });
}
