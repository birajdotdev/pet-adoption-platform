import React, { useState, useEffect, useRef } from "react";

interface ImageComponentProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
}

const ImageComponent = React.memo(
  ({ src, alt, className, ...props }: ImageComponentProps) => {
    const [imageLoaded, setImageLoaded] = useState<boolean>(false);
    const imgRef = useRef<HTMLImageElement | null>(null);
    const loadedImageRef = useRef<string | null>(null);
    const observerRef = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
      const img = imgRef.current;

      if (img && !loadedImageRef.current) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                img.src = src;
                img.onload = () => {
                  setImageLoaded(true);
                  loadedImageRef.current = src;
                  observerRef.current?.unobserve(img);
                };
                observerRef.current?.unobserve(img);
              }
            });
          },
          { rootMargin: "200px" },
        );
        observerRef.current = observer;
        observer.observe(img);
      }

      return () => {
        observerRef.current?.disconnect();
      };
    }, [src]);

    return (
      <img
        ref={imgRef}
        className={`${className} ${
          imageLoaded ? "object-cover" : "bg-gray-200"
        }`}
        src={
          loadedImageRef.current ||
          "data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw=="
        }
        alt={alt}
        loading="lazy"
        {...props}
      />
    );
  },
);

export default ImageComponent;
