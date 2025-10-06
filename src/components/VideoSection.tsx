import { useState } from "react";
import { Play } from "lucide-react";
import thumbApresentacao from "@/assets/video-thumb-apresentacao.jpg";
import thumb1 from "@/assets/video-thumb-1.jpg";
import thumb2 from "@/assets/video-thumb-2.jpg";
import thumb3 from "@/assets/video-thumb-3.jpg";

export const VideoSection = () => {
  const [activeVideo, setActiveVideo] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const videos = [
    { 
      id: 0, 
      src: "/videos/video-1.mp4", 
      title: "Transformação Real",
      description: "Antes e depois impressionante",
      thumbnail: thumb1
    },
    { 
      id: 1, 
      src: "/videos/video-2.mp4", 
      title: "Resultado Profissional",
      description: "Liso natural em casa",
      thumbnail: thumb2
    },
    { 
      id: 2, 
      src: "/videos/video-3.mp4", 
      title: "Cabelo Saudável",
      description: "Brilho e maciez garantidos",
      thumbnail: thumb3
    },
  ];

  const handleVideoClick = (index: number) => {
    setActiveVideo(index);
    setIsPlaying(true);
  };

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-background to-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 animate-fade-in">
          <h2 className="text-2xl md:text-4xl font-bold mb-2">
            Veja os <span className="text-secondary">Resultados Reais</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground">
            Transformações incríveis
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Main Video */}
          <div className="mb-8 rounded-2xl overflow-hidden shadow-2xl bg-muted relative">
            <video
              key={activeVideo}
              controls={isPlaying}
              className="w-full aspect-video"
              src={videos[activeVideo].src}
              poster={videos[activeVideo].thumbnail}
              onPlay={() => setIsPlaying(true)}
            >
              Seu navegador não suporta o elemento de vídeo.
            </video>
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <button
                  onClick={() => setIsPlaying(true)}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full p-6 shadow-2xl transition-transform hover:scale-110"
                >
                  <Play className="w-12 h-12" fill="currentColor" />
                </button>
              </div>
            )}
          </div>

          {/* Video Info */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-2">{videos[activeVideo].title}</h3>
            <p className="text-muted-foreground">{videos[activeVideo].description}</p>
          </div>

          {/* Video Thumbnails */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {videos.map((video) => (
              <button
                key={video.id}
                onClick={() => handleVideoClick(video.id)}
                className={`relative rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 group ${
                  activeVideo === video.id ? "ring-4 ring-secondary shadow-xl" : "ring-2 ring-border"
                }`}
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full aspect-video object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-center justify-center">
                  <Play className="w-10 h-10 md:w-12 md:h-12 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" fill="white" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-2 md:p-3">
                  <span className="text-white text-xs md:text-sm font-semibold block">
                    {video.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
