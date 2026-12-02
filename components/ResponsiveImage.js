import images from '../data/images.json';

export default function ResponsiveImage({ name, alt, className = '', sizes = '100vw', priority = false, style }) {
  const image = images[name];
  if (!image) throw new Error(`Unknown image: ${name}`);
  const variants = image.variants;
  const largest = variants[variants.length - 1];
  const smallest = variants[0];
  return (
    <picture>
      <source media="(max-width: 520px)" srcSet={smallest.src} type="image/webp" />
      <img
        src={largest.src}
        width={largest.width}
        height={largest.height}
        alt={alt ?? image.alt}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        style={style}
      />
    </picture>
  );
}
