import React, { useState } from "react";

const ImageWithSkeleton = ({ src, alt, className = "", imgClassName = "", ...rest }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-gray-200 rounded-lg overflow-hidden">
          <div className="absolute inset-0 animate-[shine_1.2s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        className={`transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        {...rest}
      />
    </div>
  );
};

export default ImageWithSkeleton;


