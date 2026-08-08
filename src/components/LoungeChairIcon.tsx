import { ImgHTMLAttributes } from "react";
import chairMark from "@/assets/lounge-chair-mark.png";

/**
 * Renders the official lounge-chair logo mark as a decorative element.
 * Use the `className` prop to control sizing, opacity, and positioning.
 * Dimensions/proportions of the chair itself are preserved from the source asset.
 */
const LoungeChairIcon = ({
  className,
  alt = "",
  ...rest
}: ImgHTMLAttributes<HTMLImageElement>) => (
  <img
    src={chairMark}
    alt={alt}
    aria-hidden={alt ? undefined : true}
    draggable={false}
    className={className}
    {...rest}
  />
);

export default LoungeChairIcon;
