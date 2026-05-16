import Image from "next/image";

export function ShopifyLogo({
  className = "",
  showText = false
}: {
  className?: string;
  showText?: boolean;
}) {
  return (
    <a
      aria-label="Shopify"
      className={`flex items-center gap-2 ${className}`}
      href="https://www.shopify.com/"
      rel="noreferrer"
      target="_blank"
    >
      <Image
        alt="Shopify"
        className="h-8 w-8"
        height={32}
        src="/shopify-bag-green.svg"
        width={32}
      />
      {showText ? <span className="text-sm font-semibold">Shopify</span> : null}
    </a>
  );
}
