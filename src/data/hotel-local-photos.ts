export interface HotelLocalPhoto {
  image: string;
  imageCredit?: string;
  isSample?: boolean;
}

const photoUrls = import.meta.glob('../content/blog/**/hotel-local-*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
}) as Record<string, string>;

const photoMetadata = import.meta.glob('../content/blog/**/hotel-local-*.{jpg,jpeg,png,webp}.source.json', {
  eager: true,
  import: 'default',
}) as Record<string, any>;

function toModuleKey(path: string): string {
  return `../${path.replace(/^src\//, '')}`;
}

export function getHotelLocalPhotos(paths?: string[]): HotelLocalPhoto[] {
  if (!Array.isArray(paths)) return [];

  return paths.flatMap((path) => {
    if (typeof path !== 'string' || !path.startsWith('src/content/blog/')) return [];
    const key = toModuleKey(path);
    const image = photoUrls[key];
    if (!image) return [];

    const metadata = photoMetadata[`${key}.source.json`];
    const imageCredit = metadata?.blogCredit?.requiredNotice
      || metadata?.rights?.creditNotice
      || metadata?.i18n?.ja?.credit;

    return [{ image, imageCredit }];
  });
}
