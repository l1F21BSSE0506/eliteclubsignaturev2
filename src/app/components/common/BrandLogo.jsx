import brandLogoImage from "../../../assets/Violet-Blue-Professional-Minimal-Brand-Logo-1-e1776080496783.png";

const BrandLogo = ({
  className = "",
  textClassName = "",
  markClassName = "",
  showRightMark = true,
  compact = false
}) => {
  return (
    <img
      src={brandLogoImage}
      alt="Elite Club Signature"
      className={`${compact ? "h-10 sm:h-12" : "h-14 sm:h-16"} w-auto object-contain ${className} ${textClassName} ${markClassName}`}
    />
  );
};

export { BrandLogo };
