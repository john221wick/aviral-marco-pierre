import Image from "next/image";

export default function VideoCard({ video }) {
  const {
    id,
    title,
    thumbnail,
    duration,
    channelName,
    channelAvatar,
    views,
    uploadTime,
    difficulty,
    cookingTime,
  } = video;

  return (
    <div className="cursor-pointer">
      {/* Thumbnail */}
      <div className="relative aspect-video bg-gray-200 rounded-lg overflow-hidden mb-3 hover:rounded-none transition-all duration-200">
        <Image src={thumbnail} alt={title} fill className="object-cover" />
        {/* Duration Badge */}
        <div className="absolute bottom-1 right-1 bg-black bg-opacity-80 text-white text-xs px-1.5 py-0.5 rounded font-medium">
          {duration}
        </div>
        {/* Difficulty Badge */}
        <div className="absolute top-1 left-1 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">
          {difficulty}
        </div>
      </div>

      {/* Video Info */}
      <div className="flex space-x-3">
        {/* Channel Avatar */}
        <div className="flex-shrink-0">
          <Image
            src={channelAvatar}
            alt={channelName}
            width={36}
            height={36}
            className="rounded-full"
          />
        </div>

        {/* Video Details */}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1 leading-tight">
            {title}
          </h3>
          <p className="text-xs text-gray-600 mb-0.5">{channelName}</p>
          <div className="flex items-center text-xs text-gray-600 space-x-1">
            <span>{views} views</span>
            <span>•</span>
            <span>{uploadTime}</span>
          </div>
          <div className="text-xs text-orange-600 mt-0.5">🕒 {cookingTime}</div>
        </div>
      </div>
    </div>
  );
}
