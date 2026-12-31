import Image from "next/image";

interface AssetImageProps {
  /** File name inside public/sites/pluang/images. */
  file: string;
  width: number;
  height: number;
  alt?: string;
  className?: string;
  eager?: boolean;
}

export function AssetImage({ file, width, height, alt = "", className, eager = false }: AssetImageProps) {
  return (
    <Image
      src={`/sites/pluang/images/${file}`}
      width={width}
      height={height}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      draggable={false}
      unoptimized
    />
  );
}
