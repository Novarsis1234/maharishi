import React, { useState } from "react";
import overviewImg from "../../assets/images/video-banner.jpg";
import { Link } from "react-router-dom";

/* ================= VIDEO DATA ================= */
const videoList = [
  {
    title: "Independence Day Celebration - 2025",
    thumbnail: "/Images/videoPic1.jpg",
    videoUrl: "https://www.youtube.com/embed/bXc8091VNiE",
  },
  {
    title: "Youth Parliament Debate - 2025",
    thumbnail: "/Images/videoPic2.jpg",
    videoUrl: "https://www.youtube.com/embed/0kJBmaz9bis",
  },
  {
    title: "Kamaraj Birthday Celebration - 2025",
    thumbnail: "/Images/videoPic3.jpg",
    videoUrl: "https://www.youtube.com/embed/0kJBmaz9bis",
  },
  {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic4.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic5.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic6.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic7.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic8.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic9.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic10.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic11.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic12.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic13.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic14.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic15.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic16.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic17.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic18.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic19.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic20.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic21.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic22.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  }, {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic23.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic24.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic25.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic26.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic27.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic28.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic29.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic30.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic31.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic32.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic33.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic34.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic35.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic36.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic37.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic38.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic39.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic40.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic41.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic42.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic43.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic44.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic45.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic46.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic47.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic48.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic49.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic50.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic51.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic52.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic53.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic54.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic55.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic56.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic57.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic58.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
   {
    title: "Guru Purnima Celebration - 2025",
    thumbnail: "/Images/videoPic59.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_4",
  },
  
];


/* ================= COMPONENT ================= */
const Video = () => {
  const [activeVideo, setActiveVideo] = useState(videoList[0]);

  return (
    <>
      {/* ================= TOP BANNER ================= */}
      <div className="relative w-full h-[260px] md:h-[380px] lg:h-[450px] overflow-hidden">
        <img
          src={overviewImg}
          alt="Video Gallery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="absolute inset-0 flex items-center px-6 md:px-16">
          <div className="flex items-center gap-4">
            <span className="w-1 h-12 bg-red-600"></span>
            <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold">
              Video Gallery
            </h1>
          </div>
        </div>
      </div>

      {/* ================= BREADCRUMB ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-6">
        <div className="flex justify-end text-sm font-medium">
          <Link to="/" className="text-gray-600 hover:text-red-600 transition">
            HOME
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-red-600 font-semibold">VIDEO GALLERY</span>
        </div>
      </div>

      {/* ================= MAIN VIDEO PLAYER ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 mt-10">
        <div className="aspect-video w-full rounded-lg overflow-hidden shadow-xl">
          <iframe
            src={activeVideo.videoUrl}
            title={activeVideo.title}
            allow="autoplay; encrypted-media"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </div>
      </div>

      {/* ================= VIDEO GRID ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {videoList.map((video, index) => (
            <div
              key={index}
              onClick={() => setActiveVideo(video)}
              className={`cursor-pointer group rounded-lg overflow-hidden shadow-lg border-2 ${
                activeVideo.videoUrl === video.videoUrl
                  ? "border-red-600"
                  : "border-transparent"
              }`}
            >
              {/* Thumbnail */}
              <div className="relative">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-[200px] object-cover"
                />

                {/* Play Icon */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <div className="bg-white/90 p-3 rounded-full">
                    ▶
                  </div>
                </div>
              </div>

              {/* Title */}
              <div className="p-3 text-center text-sm font-semibold">
                {video.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Video;
