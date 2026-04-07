import { useState } from "react";

const projects = [

  { img: "/asset/Blue Soft Book Cover Mockup Pinterest Pin (1).jpg.jpeg" },
  { img: "/asset/Blue Soft Book Cover Mockup Pinterest Pin (2).jpg.jpeg" },
  { img: "/asset/Blue Soft Book Cover Mockup Pinterest Pin (3).jpg.jpeg" },
  { img: "/asset/Blue Soft Book Cover Mockup Pinterest Pin (4).jpg.jpeg" },
  { img: "/asset/Blue Soft Book Cover Mockup Pinterest Pin.jpg.jpeg" },
  { img: "/asset/Blue Soft Book Cover Mockup Pinterest Pin_20260212_002220_0000.jpg.jpeg" },
  { img: "/asset/Blue Soft Book Cover Mockup Pinterest Pin_20260212_133133_0000.png" },
  { img: "/asset/Blue Soft Book Cover Mockup Pinterest Pin_20260213_194644_0000.jpg.jpeg" },
  { img: "/asset/Blue Soft Book Cover Mockup Pinterest Pin_20260219_230305_0000.jpg.jpeg" },
  { img: "/asset/Copy of amaZING cover art (1).jpg.jpeg" },
  { img: "/asset/Copy of amaZING cover art.jpg.jpeg" },
  { img: "/asset/Copy of Beige and White Minimalist Photocentric Wellness EBook Cover (3).jpg.jpeg" },
  { img: "/asset/Copy of Title Here.jpg.jpeg" },
  { img: "/asset/Grey Modern Mistery Ebook Cover (11 x 8 in) (2).png" },
  { img: "/asset/Hearts of Ruin.jpg.jpeg" },
  { img: "/asset/Brown Illustration Eternal Romance Book Cover (2).jpg.jpeg" },
  { img: "/asset/Title Here (1).jpg.jpeg" },
  { img: "/asset/Title Here (3).jpg.jpeg" },
  { img: "/asset/Title Here_20260213_193454_0000.jpg.jpeg" },
  { img: "/asset/Title Here_20260219_225713_0000.jpg.jpeg" },
  { img: "/asset/TITLE HERE_20260219_234351_0000.jpg.jpeg" },
  { img: "/asset/Title_20260212_171311_0000.jpg.jpeg" },
  { img: "/asset/Untitled (11 x 8 in).png" },
  { img: "/asset/1_20260219_002806_0000.jpg.jpeg" },
  { img: "/asset/amaZING cover art (2).jpg.jpeg" },
  { img: "/asset/amaZING cover art.jpg.jpeg" },
];



export default function Work() {

  const [selectedImage, setSelectedImage] = useState(null);
  const filteredProjects = projects;

  return (
    <section
      id="work"
      className="py-20 px-8 bg-sitebg text-sitetext cursor-default"
    >
      <h3 className="text-3xl mb-12 text-center font-extrabold text-heading">
        My Work
      </h3>



      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredProjects.map((p, i) => (
          <div
            key={i}
            className="bg-white/80 border border-pink-200 rounded-3xl overflow-hidden hover:scale-105 hover:shadow-xl hover:shadow-pink-200/40 transition cursor-pointer"
            onClick={() => setSelectedImage(p.img)}
          >
            <img
              src={p.img}
              alt="Portfolio Work"
              className="w-full h-80 object-cover"
            />
          </div>
        ))}
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-sitetext/90 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-[90%] max-h-[90%]">
            <button
              onClick={(event) => {
                event.stopPropagation();
                setSelectedImage(null);
              }}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 rounded-full bg-white/90 text-sitetext w-10 h-10 flex items-center justify-center text-2xl font-bold shadow-md hover:bg-white transition"
            >
              ×
            </button>
            <img
              src={selectedImage}
              alt="Full Preview"
              className="max-w-[90vw] max-h-[90vh] rounded-lg shadow-lg object-contain"
              onClick={(event) => event.stopPropagation()}
            />
          </div>
        </div>
      )}
    </section>
  );
}
