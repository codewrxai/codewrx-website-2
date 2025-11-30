interface FeatureSectionProps {
  title: string;
  subtitle: string;
  buttonText: string;
  backgroundColor: string;
  imageUrl: string;
  imagePosition: 'left' | 'right';
}

export function FeatureSection({
  title,
  subtitle,
  buttonText,
  backgroundColor,
  imageUrl,
  imagePosition,
}: FeatureSectionProps) {
  const isImageRight = imagePosition === 'right';

  return (
    <div className={`${backgroundColor} py-12 px-6`}>
      <div className="max-w-6xl mx-auto">
        <div className={`flex flex-col ${isImageRight ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8`}>
          {/* Text Content */}
          <div className="flex-1 space-y-6">
            <h2 className="text-purple-700">
              {title}
            </h2>
            <p className="text-gray-700">
              {subtitle}
            </p>
            <button className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-3 rounded-full hover:shadow-lg transition-all">
              {buttonText}
            </button>
          </div>

          {/* Image */}
          <div className="flex-1 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-300">
              <img
                src={imageUrl}
                alt={title}
                className="w-full h-[300px] object-cover"
              />
            </div>
            {/* Decorative blob */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-purple-300/30 to-orange-300/30 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
