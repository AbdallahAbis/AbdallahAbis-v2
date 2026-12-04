import Head from 'next/head';
import About from '../components/about';
import Contact from '../components/contact';
import Header from '../components/header';
import Layout from '../components/layout/layout';
import Testimonials from '../components/testimonials';
import Work from "../components/work";
import { getContentByPath } from "../lib/queryMarkdown";
import { siteTitle, siteUrl } from "../lib/site";

// Link previews (LinkedIn, Slack, iMessage, X) need absolute URLs.
const shareImage = `${siteUrl}/og.png`;

const IndexPage = ({
  navData,
  headerData,
  aboutData,
  workData,
  testimonialsData,
  contactData,
}) => {
  return (
    <>
      <Head>
        <meta
          name="description"
          content={`${siteTitle}. ${headerData.summary}`}
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/`} />
        <meta property="og:site_name" content="Abdallah Abis" />
        <meta property="og:title" content={`Abdallah Abis | ${siteTitle}`} />
        <meta property="og:description" content={headerData.summary} />
        <meta property="og:image" content={shareImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content={`Abdallah Abis, ${siteTitle}: the abis.dev hero`}
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Abdallah Abis | ${siteTitle}`} />
        <meta name="twitter:description" content={headerData.summary} />
        <meta name="twitter:image" content={shareImage} />
      </Head>
      <Layout data={navData}>
        <Header data={headerData} />
        <About data={aboutData} />
        <Work data={workData} />
        <Testimonials data={testimonialsData} />
        <Contact data={contactData} />
      </Layout>
    </>
  );
};

export default IndexPage;

// this will retrieve content for each individual section
export async function getStaticProps() {
  // getContentByPath is accepting one argument which is the name of the folder that holds the content of the section
  const navData = await getContentByPath("navigation");
  const headerData = await getContentByPath("header");
  const testimonialsData = await getContentByPath("testimonials");
  const pureAboutData = (await getContentByPath("about")) || {};
  const workData = await getContentByPath("work");
  const contactData = await getContentByPath("contact");

  // const imgSrc = pureAboutData?.images[0];
  // const { img, css: blurredImage } = await getPlaiceholder(imgSrc);
  const aboutData = { ...pureAboutData };

  // this props are returned and can be used by the IndexPage
  return {
    props: {
      navData,
      headerData,
      aboutData,
      workData,
      testimonialsData,
      contactData,
    },
  };
}
