export const resolveProductImage = (src, backendUrl) => {
  if (!src) return '/assets/p_img1.png';
  if (src.startsWith('http://') || src.startsWith('https://')) return src;
  if (src.startsWith('/uploads/')) return `${backendUrl}${src}`;
  if (src.startsWith('/assets/')) return src;
  return `/assets/${src.replace(/^\/+/, '')}`;
};

export const getFallbackAssetPath = (src) => {
  if (!src) return '/assets/p_img1.png';
  const fileName = src.split('/').pop();
  return `/assets/${fileName}`;
};
