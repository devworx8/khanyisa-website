import Image from "next/image";

interface CardProps {
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  icon?: React.ReactNode;
  href?: string;
  className?: string;
}

export default function Card({
  title,
  description,
  imageSrc,
  imageAlt,
  icon,
  className = "",
}: CardProps) {
  return (
    <article
      className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 ${className}`}
    >
      {imageSrc && (
        <div className="relative h-48 w-full">
          <Image
            src={imageSrc}
            alt={imageAlt || title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}
      <div className="p-6">
        {icon && (
          <div className="mb-3 text-primary" aria-hidden="true">
            {icon}
          </div>
        )}
        <h3 className="text-xl font-heading font-bold text-neutral-900 mb-2">
          {title}
        </h3>
        <p className="text-neutral-600 leading-relaxed">{description}</p>
      </div>
    </article>
  );
}
