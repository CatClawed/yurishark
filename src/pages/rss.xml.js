import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '@app/consts';
import { getFolderSlug } from '@app/utils/get-slug';

export async function GET(context) {
	const posts = (await getCollection('blog'))
		.filter((p) => p.data.pubDate);
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts.map((post) => ({
			...post.data,
			link: `${getFolderSlug(post)}`,
		})),
	});
}
