import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

type GalleryMeta = {
  title: string;
  description: string;
  position?: string;
};

const imageModules = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const imageMeta: Record<string, GalleryMeta> = {
  'graduation-ceremony.jpg': {
    title: 'Graduation Ceremony',
    description: 'Celebrating a defining academic milestone in biomedical engineering.',
    position: 'center',
  },
  'formal-portrait.jpg': {
    title: 'Professional Portrait',
    description: 'A confident expression of leadership, discipline, and personal identity.',
    position: 'top',
  },
  'graduation-stole.jpg': {
    title: 'Class of 2025',
    description: 'Marking the transition from student training to real-world healthcare innovation.',
    position: 'top',
  },
  'office-work.jpg': {
    title: 'Focused Execution',
    description: 'Designing and building practical systems in a professional work environment.',
    position: 'center',
  },
  'campus-steps.jpg': {
    title: 'Campus Presence',
    description: 'Grounded in community, growth, and the journey that shaped my path.',
    position: 'center',
  },
  'microscope-research.jpg': {
    title: 'Hands-On Research',
    description: 'Connecting biomedical science with intelligent problem-solving in the lab.',
    position: 'center',
  },
  'vs-interface.jpg': {
    title: 'In the Code',
    description: 'A direct look into the development environment where healthcare software ideas become working systems.',
    position: 'left top',
  },
  'classroom-presentation.jpg': {
    title: 'Knowledge in Motion',
    description: 'Presenting biomedical concepts with clarity, confidence, and a strong commitment to shared learning.',
    position: 'center',
  },
};

const imageOrder = [
  'graduation-ceremony.jpg',
  'formal-portrait.jpg',
  'graduation-stole.jpg',
  'office-work.jpg',
  'campus-steps.jpg',
  'microscope-research.jpg',
  'vs-interface.jpg',
  'classroom-presentation.jpg',
];

const images = imageOrder
  .map((fileName) => {
    const modulePath = Object.keys(imageModules).find((path) => path.endsWith(`/${fileName}`));
    if (!modulePath) return null;

    return {
      src: imageModules[modulePath],
      title: imageMeta[fileName].title,
      description: imageMeta[fileName].description,
      position: imageMeta[fileName].position ?? 'center',
    };
  })
  .filter((image): image is NonNullable<typeof image> => image !== null);

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      }

      if (event.key === 'ArrowRight') {
        setActiveIndex((current) => (current === null ? 0 : (current + 1) % images.length));
      }

      if (event.key === 'ArrowLeft') {
        setActiveIndex((current) =>
          current === null ? images.length - 1 : (current - 1 + images.length) % images.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  const activeImage = activeIndex === null ? null : images[activeIndex];

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === null ? images.length - 1 : (current - 1 + images.length) % images.length,
    );
  };

  const showNext = () => {
    setActiveIndex((current) => (current === null ? 0 : (current + 1) % images.length));
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    setTouchStartX(event.changedTouches[0].clientX);
    setTouchEndX(null);
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    setTouchEndX(event.changedTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return;

    const swipeDistance = touchStartX - touchEndX;
    const threshold = 50;

    if (swipeDistance > threshold) {
      showNext();
    } else if (swipeDistance < -threshold) {
      showPrevious();
    }

    setTouchStartX(null);
    setTouchEndX(null);
  };

  return (
    <section id="gallery" className="py-24 bg-theme-muted relative overflow-hidden">
      <div className="absolute top-0 left-0 h-full w-full pointer-events-none overflow-hidden opacity-[0.02] select-none">
        <div className="text-[20rem] font-bold whitespace-nowrap -rotate-12 translate-y-20">
          INNOVATION / RESEARCH / IMPACT
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-[0.3em] text-accent font-bold mb-4"
          >
            Milestones
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            A Journey of <span className="text-gradient">Growth</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500"
          >
            Personal moments from academic achievement, research practice, and professional growth.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <motion.button
              key={image.src}
              type="button"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className="group relative text-left"
              onClick={() => setActiveIndex(index)}
              whileHover={{ y: -6 }}
            >
              <div className="aspect-[3/4] rounded-3xl overflow-hidden glass-card p-2">
                <div className="relative h-full w-full overflow-hidden rounded-2xl">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    style={{ objectPosition: image.position }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <p className="text-[10px] uppercase tracking-[0.25em] text-white/60 mb-3">Tap to expand</p>
                      <h4 className="text-xl font-bold text-white mb-2">{image.title}</h4>
                      <p className="text-sm text-slate-300">{image.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-md p-4 md:p-8"
            onClick={() => setActiveIndex(null)}
          >
            <div className="flex h-full items-center justify-center">
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="relative w-full max-w-6xl"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-accent"
                  aria-label="Close image preview"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="glass-card overflow-hidden rounded-[2rem]">
                  <div className="grid lg:grid-cols-[minmax(0,1fr)_320px]">
                    <div
                      className="relative bg-black"
                      onTouchStart={handleTouchStart}
                      onTouchMove={handleTouchMove}
                      onTouchEnd={handleTouchEnd}
                    >
                      <img
                        src={activeImage.src}
                        alt={activeImage.title}
                        className="max-h-[75vh] w-full object-contain"
                        style={{ objectPosition: activeImage.position }}
                      />

                      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center pb-4 lg:hidden">
                        <div className="rounded-full bg-black/45 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white/75">
                          Swipe to browse
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between gap-8 p-6 md:p-8">
                      <div>
                        <p className="text-xs uppercase tracking-[0.25em] text-accent mb-4">
                          Gallery Preview
                        </p>
                        <h4 className="text-2xl md:text-3xl font-bold mb-4">{activeImage.title}</h4>
                        <p className="text-slate-400 leading-relaxed">{activeImage.description}</p>
                      </div>

                      <div className="space-y-5">
                        <div className="grid grid-cols-3 gap-3">
                          {images.map((image, index) => {
                            const isActive = index === activeIndex;

                            return (
                              <button
                                key={image.src}
                                type="button"
                                onClick={() => setActiveIndex(index)}
                                className={`overflow-hidden rounded-2xl border p-1 transition-all ${
                                  isActive
                                    ? 'border-accent bg-accent/10'
                                    : 'border-white/10 bg-white/5 hover:border-white/30'
                                }`}
                                aria-label={`View ${image.title}`}
                              >
                                <img
                                  src={image.src}
                                  alt={image.title}
                                  className="aspect-[3/4] w-full rounded-xl object-cover"
                                  style={{ objectPosition: image.position }}
                                />
                              </button>
                            );
                          })}
                        </div>

                        <div className="flex items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={showPrevious}
                            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white transition-colors hover:border-accent hover:bg-accent"
                          >
                            <ChevronLeft className="h-4 w-4" />
                            Previous
                          </button>
                          <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                            {activeIndex + 1} / {images.length}
                          </span>
                          <button
                            type="button"
                            onClick={showNext}
                            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white transition-colors hover:border-accent hover:bg-accent"
                          >
                            Next
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
