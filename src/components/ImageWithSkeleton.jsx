"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const ImageWithSkeleton = ({
  wrapperClassName,
  skeletonClassName,
  className,
  onLoad,
  alt,
  ...props
}) => {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [props.src]);

  return (
    <div className={cn("relative h-full w-full overflow-hidden", wrapperClassName)}>
      {!loaded && (
        <Skeleton
          className={cn(
            "pointer-events-none absolute inset-0 h-full w-full rounded-none border-0",
            skeletonClassName
          )}
        />
      )}
      <Image
        ref={imgRef}
        alt={alt}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        className={cn(
          "transition-opacity duration-300",
          className,
          loaded ? "opacity-100" : "opacity-0"
        )}
        {...props}
      />
    </div>
  );
};

export default ImageWithSkeleton;
