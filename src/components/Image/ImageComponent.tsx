import { useState, useEffect } from "react";

export default function ImageComponent({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [imageLoaded, setImageLoaded] = useState<boolean>(false);
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      setImageLoaded(true);
    };
    img.src = src;
  }, [src]);

  return imageLoaded ? (
    <img
      className={className == null ? "" : `object-cover ${className}`}
      src={src}
      onLoad={() => {
        setImageLoaded(true);
      }}
      alt={alt}
      loading="lazy"
    />
  ) : (
    <div className={`${className} !bg-gray-200`}></div>
  );
}
