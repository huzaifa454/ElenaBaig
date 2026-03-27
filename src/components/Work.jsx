import { useState } from "react";

const projects = [
  { img: "/asset/1_20260219_002806_0000.jpg.jpeg" },
  { img: "/asset/amaZING cover art (2).jpg.jpeg" },
  { img: "/asset/amaZING cover art.jpg.jpeg" },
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
  { img: "/asset/Copy of Title Here.jpg.jpeg" },
  { img: "/asset/Grey Modern Mistery Ebook Cover (11 x 8 in) (2).png" },
  { img: "/asset/Title Here (1).jpg.jpeg" },
  { img: "/asset/Title Here (3).jpg.jpeg" },
  { img: "/asset/Title Here_20260213_193454_0000.jpg.jpeg" },
  { img: "/asset/Title Here_20260219_225713_0000.jpg.jpeg" },
  { img: "/asset/TITLE HERE_20260219_234351_0000.jpg.jpeg" },
  { img: "/asset/Title_20260212_171311_0000.jpg.jpeg" },
  { img: "/asset/Untitled (11 x 8 in).png" },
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
            className="bg-black border border-gray-800 rounded-lg overflow-hidden hover:scale-105 transition cursor-pointer"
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
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Full Preview"
            className="max-w-[90%] max-h-[90%] rounded-lg shadow-lg"
          />
        </div>
      )}
    </section>
  );
}
