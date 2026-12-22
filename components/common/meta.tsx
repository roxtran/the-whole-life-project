import Head from "next/head";

const SITE_NAME = "The Whole Life Project";

interface MetaProps {
  title: string;
  desc?: string;
  ogImage?: string;
  canonical?: string;
}

const Meta = ({
  title = SITE_NAME,
  desc = "The Whole Life Project",
  ogImage = "/img/og/home.jpg",
  canonical = process.env.HOME_URL,
}: MetaProps) => (
  <Head>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta property="og:title" content={`${title} - ${SITE_NAME}`} />
    <meta property="og:type" content="website" />
    <meta property="og:url" content={canonical} />
    <meta property="og:image" content={ogImage?.includes("http") ? ogImage : process.env.HOME_URL + ogImage} />
    <meta property="og:description" content={desc} />
    <meta property="og:site_name" content={SITE_NAME} />
    <meta name="description" content={desc} />
    <title>{`${title} - ${SITE_NAME}`}</title>
  </Head>
);
export default Meta;
