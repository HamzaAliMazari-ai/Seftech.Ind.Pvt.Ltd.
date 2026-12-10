import { Helmet } from 'react-helmet-async';

export default function SEOHead({
  title,
  description,
  image = '/images/hero/hero-solar-seychelles.jpg',
}) {
  const fullTitle = title
    ? `${title} | SEFTECH India Pvt. Ltd.`
    : 'SEFTECH India Pvt. Ltd. | Global EPC & Industrial Infrastructure';
  const metaDesc =
    description ||
    'SEFTECH India Pvt. Ltd. — Incorporated in 1975, delivering turnkey EPC projects across Power, Sugar & Cement Plants, Infrastructure, Railways, and Agriculture.';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content="website" />
    </Helmet>
  );
}
