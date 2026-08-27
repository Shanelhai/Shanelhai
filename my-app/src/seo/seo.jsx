import React from "react";
import { Helmet } from "react-helmet-async";

const SITE_URL = "https://YOUR-DOMAIN.com";

const SEO = ({
  title,
  description,
  path = "/",
  image = "/og-image.jpg",
}) => {

  const url = `${SITE_URL}${path}`;

  return (
    <Helmet>

      {/* =========================
          BASIC SEO
      ========================== */}

      <title>{title}</title>

      <meta
        name="description"
        content={description}
      />

      <meta
        name="robots"
        content="index, follow"
      />

      <link
        rel="canonical"
        href={url}
      />


      {/* =========================
          OPEN GRAPH
      ========================== */}

      <meta
        property="og:type"
        content="website"
      />

      <meta
        property="og:title"
        content={title}
      />

      <meta
        property="og:description"
        content={description}
      />

      <meta
        property="og:url"
        content={url}
      />

      <meta
        property="og:site_name"
        content="Shanelhai Saifi Portfolio"
      />

      <meta
        property="og:image"
        content={`${SITE_URL}${image}`}
      />


      {/* =========================
          TWITTER / X
      ========================== */}

      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        name="twitter:title"
        content={title}
      />

      <meta
        name="twitter:description"
        content={description}
      />

      <meta
        name="twitter:image"
        content={`${SITE_URL}${image}`}
      />
    <script type="application/ld+json">
  {JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",

    name: "Shanelhai Saifi",

    url: SITE_URL,

    jobTitle: "Full Stack Developer",

    email: "mailto:shanelhai7@gmail.com",

    sameAs: [
      "https://github.com/Shanelhai",
      "https://www.linkedin.com/in/shanelhai"
    ],

    knowsAbout: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MERN Stack",
      "REST APIs",
      "Web Development"
    ]
  })}
</script>
    </Helmet>
  );
};

export default SEO;