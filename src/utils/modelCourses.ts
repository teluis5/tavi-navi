import { getCollection } from 'astro:content';
import { getArticleSlug } from './slug';

/** 公開記事に対応するコースのみ返す。見出し・地域・URLは記事を正本とする。 */
export async function getPublishedModelCourses() {
  const [courses, articles] = await Promise.all([
    getCollection('modelCourses'),
    getCollection('articles', ({ data }) => data.lang === 'ja' && !data.draft && data.category === 'モデルコース'),
  ]);
  const articlesById = new Map(articles.map((article) => [article.id, article]));
  return courses.flatMap((course) => {
    const article = articlesById.get(course.id);
    if (!article) return [];
    const slug = getArticleSlug(article.id, article.data.pref);
    return [{ id: course.id, data: course.data, article, url: `/${article.data.pref}/${slug}/` }];
  });
}
