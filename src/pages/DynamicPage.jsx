import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const STRAPI_URL = "http://localhost:1337";

export default function DynamicPage() {
  const { slug } = useParams();
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);

  const currentSlug = slug || 'home';

  useEffect(() => {
    const fetchPage = async () => {
      setLoading(true);
      console.log("fetch started");
      try {
        const response = await fetch(
          `${STRAPI_URL}/api/pages?filters[slug][$eq]=${currentSlug}&populate=*`
        );
        const json = await response.json();
        
        if (json.data && json.data.length > 0) {
      
          const actualData = json.data[0];
          // const actualData = rawData;
          
          setPageData(actualData);
        } else {
          setPageData(null); // Triggers the 404 UI
        }
      } catch (error) {
        console.error("Error fetching page:", error);
        setPageData(null);
      } finally {
        setLoading(false);
        console.log("fetch completed");
      }
    };

    fetchPage();
  }, [currentSlug]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <p className="text-gray-500 animate-pulse text-lg">Loading content...</p>
      </div>
    );
  }

  if (!pageData) {
    return (
      <div className="text-center mt-20">
        <h1 className="text-6xl font-bold text-gray-200">404</h1>
        <p className="text-xl text-gray-600 mt-4">Page Not Found</p>
      </div>
    );
  }

  return (
    <main className="max-w-8xl p-8 bg-white shadow-lg rounded-2xl m-0 ">
      <h1 className="text-4xl font-extrabold text-gray-900 border-b pb-4">
  {pageData.title}
</h1>

<div className="mt-6 text-gray-700 leading-relaxed text-lg">
  {pageData.content?.map((block, index) => {
    if (block.type === "paragraph") {
      return (
        <p key={index}>
          {block.children.map((child, i) => child.text).join("")}
        </p>
      );
    }
    return null;
  })}
  
   {/* 🔹 HERO SECTION (dpHero) */}
   {pageData.dpHero?.map((hero) => (
    <section key={hero.id} className="mt-8 bg-gray-100 p-6 rounded-xl">
      <h2 className="text-2xl font-bold text-gray-800">
        {hero.heading}
      </h2>
      <p className="mt-3 text-gray-600 leading-relaxed">
        {hero.paragraph}
      </p>
    </section>
  ))}

</div>
    </main>
  );
}