import { useEffect, useRef, useState } from 'react';
import { Film, Play, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  GALLERY_VIDEOS,
  GalleryItem,
  GalleryVideoItem,
  ServiceCategory,
  VideoGroup,
} from '../data/siteData';
import { ResilientImage } from './ResilientImage';

const FILTER_OPTIONS: Array<'All' | ServiceCategory> = [
  'All',
  'Siding',
  'Roofing',
  'Decks',
  'Sheds',
  'Gutters',
];

const VIDEO_GROUPS: VideoGroup[] = ['House Siding', 'Roofing'];

function GalleryVideoCard({ video }: { video: GalleryVideoItem }) {
  const [hasStarted, setHasStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handlePlayClick = () => {
    setHasStarted(true);
    const el = videoRef.current;
    if (el) {
      el.play().catch(() => {
        // User can still start playback via native controls
      });
    }
  };

  return (
    <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
      <div className="relative aspect-video w-full bg-slate-950 border-b border-slate-200 overflow-hidden">
        <video
          ref={videoRef}
          src={video.src}
          poster={video.poster}
          controls
          playsInline
          preload="metadata"
          onPlay={() => setHasStarted(true)}
          className="w-full h-full object-contain"
        >
          Your browser does not support embedded video playback.
        </video>

        {!hasStarted && (
          <button
            type="button"
            onClick={handlePlayClick}
            aria-label={`Play ${video.title} video`}
            className="absolute inset-0 flex items-center justify-center bg-[#12143B]/35 hover:bg-[#12143B]/45 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#F29D12]"
          >
            <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#F29D12] hover:bg-[#DC8B0A] text-[#1B1E54] shadow-lg flex items-center justify-center transition-transform hover:scale-105">
              <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-0.5" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <p className="text-xs font-medium text-slate-500">
          <span className="text-[#A36200] font-semibold">{video.group}</span>
          <span className="mx-1.5" aria-hidden="true">
            ·
          </span>
          <span>{video.location}</span>
        </p>
        <h4 className="mt-1.5 font-display font-bold text-lg text-[#1B1E54]">
          {video.title}
        </h4>
        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
          {video.description}
        </p>
      </div>
    </article>
  );
}

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<'All' | ServiceCategory>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    if (selectedItem) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <section id="gallery" className="py-16 lg:py-24 bg-[#F7F8FB] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#A36200]">Project Gallery</p>
            <h2
              className="mt-2 font-display font-bold text-[#1B1E54] tracking-tight text-3xl sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Big Homes. Clean Craft.
            </h2>
            <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
              Filter by trade or tap any home for a closer look.
            </p>
          </div>

          {/* Functional category filter buttons */}
          <div
            role="group"
            aria-label="Filter gallery by trade"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-lg self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B1E54] ${
                    isActive
                      ? 'bg-[#1B1E54] text-white'
                      : 'text-slate-600 hover:text-[#1B1E54] hover:bg-slate-50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery photo grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group text-left bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-[#1B1E54]/40 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B1E54] cursor-pointer flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className={`w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200 ${
                    item.imagePositionClass || 'object-center'
                  }`}
                />
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs font-medium text-slate-500">
                  <span className="text-[#A36200] font-semibold">{item.category}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{item.location}</span>
                </p>
                <h3 className="mt-1.5 font-display font-bold text-lg text-[#1B1E54] group-hover:text-[#A36200] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Project Videos: House Siding & Roofing */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#A36200]">Project Videos</p>
            <h3
              className="mt-1.5 font-display font-bold text-[#1B1E54] tracking-tight text-2xl sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              House Siding &amp; Roofing Walkthroughs
            </h3>
            <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
              Press play on any clip below to view exterior workmanship up close.
            </p>
          </div>

          <div className="mt-8 space-y-10">
            {VIDEO_GROUPS.map((groupName) => {
              const groupVideos = GALLERY_VIDEOS.filter(
                (video) => video.group === groupName
              );

              return (
                <div key={groupName}>
                  <div className="flex items-center gap-3 mb-4">
                    <h4 className="font-display font-bold text-lg sm:text-xl text-[#1B1E54]">
                      {groupName}
                    </h4>
                    <span className="h-px flex-1 bg-slate-200" aria-hidden="true" />
                  </div>

                  {groupVideos.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                      {groupVideos.map((video) => (
                        <GalleryVideoCard key={video.id} video={video} />
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white border border-dashed border-slate-300 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="w-11 h-11 rounded-lg bg-[#F7F8FB] border border-slate-200 flex items-center justify-center shrink-0">
                        <Film className="w-5 h-5 text-[#1B1E54]" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-display font-semibold text-base text-[#1B1E54]">
                          {groupName} videos ready to add
                        </p>
                        <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                          No uploaded {groupName.toLowerCase()} video files are in the
                          project folder yet. Once your video files are added, they
                          will display here with thumbnail posters and play controls.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox preview modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white rounded-xl max-w-3xl w-full overflow-hidden border border-slate-200 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  <span className="text-[#A36200] font-semibold">{selectedItem.category}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{selectedItem.location}</span>
                </p>
                <h3
                  id="gallery-modal-title"
                  className="font-display font-bold text-lg text-[#1B1E54]"
                >
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close project preview"
                className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-[#1B1E54] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-[16/10] w-full bg-slate-100">
              <ResilientImage
                src={selectedItem.image}
                alt={selectedItem.imageAlt}
                fallbackTitle={selectedItem.title}
                className={`w-full h-full object-cover ${
                  selectedItem.imagePositionClass || 'object-center'
                }`}
              />
            </div>

            <div className="px-5 py-4 bg-white">
              <p className="text-sm text-slate-700 leading-relaxed">
                {selectedItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
