import { useState } from "react";
import Image from "next/image";

const PRIMARY_LOGO_PATH = "/brand-logo.png";
const FALLBACK_LOGO_PATH = "/logo-bridgehire.svg";

type BrandLogoProps = {
  size?: number;
  priority?: boolean;
  className?: string;
};

// BrandLogo tries to load a PNG dropped at public/brand-logo.png and falls back to the default SVG.
export const BrandLogo = ({ size = 56, priority = false, className }: BrandLogoProps) => {
  const [src, setSrc] = useState(PRIMARY_LOGO_PATH);

  return (
    <Image
      src={src}
      alt="BridgeHire logo"
      width={size}
      height={size}
      priority={priority}
      className={className}
      onError={() => {
        if (src !== FALLBACK_LOGO_PATH) {
          setSrc(FALLBACK_LOGO_PATH);
        }
      }}
    />
  );
};
