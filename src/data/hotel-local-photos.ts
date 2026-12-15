import rakutenPhotoApi from './rakuten-photo-api.json';

export interface HotelLocalPhoto {
  image: string;
  imageCredit?: string;
  apiSourceUrl?: string;
  caption?: string;
  alt?: string;
  imageMetadata?: {
    creator?: string;
    sourceUrl?: string;
    license?: string;
    licenseUrl?: string;
    derivative?: string;
  };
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
    if (metadata?.creator === '楽天トラベル' || metadata?.provider?.nameJa === '楽天トラベル') {
      const records = rakutenPhotoApi.hotels as Record<string, { hotelImageUrl: string | null; roomImageUrl: string | null }>;
      const record = records[String(metadata.hotelNo)];
      if (metadata.sourceMethod !== 'Rakuten Travel API' ||
          !['hotelImageUrl', 'roomImageUrl'].includes(metadata.apiField) ||
          !record || !metadata.imageSourceUrl ||
          record[metadata.apiField as 'hotelImageUrl' | 'roomImageUrl'] !== metadata.imageSourceUrl) return [];
    }

    const imageCredit = metadata?.blogCredit?.requiredNotice
      || metadata?.rights?.creditNotice
      || metadata?.i18n?.ja?.credit;
    const imageMetadata = {
      creator: metadata?.creator,
      sourceUrl: metadata?.sourceUrl,
      license: metadata?.license,
      licenseUrl: metadata?.licenseUrl,
      derivative: metadata?.derivative,
    };

    return [{
      image,
      apiSourceUrl: metadata?.sourceMethod === 'Rakuten Travel API' ? metadata.imageSourceUrl : undefined,
      imageCredit,
      caption: metadata?.galleryCaption || metadata?.i18n?.ja?.caption,
      alt: metadata?.i18n?.ja?.alt,
      imageMetadata: Object.values(imageMetadata).some(Boolean) ? imageMetadata : undefined,
    }];
  });
}
