import { Avatar, AvatarFallback, AvatarImage } from "@/components/atom/avatar";


export function AvatarStack({ userCount }: AvatarStackProps) {
  const displayedAvatarCount = Math.min(userCount, 4); // Show max 4 avatars
  const remaining = userCount - displayedAvatarCount;

  return (
    <div className="flex items-center">
      {Array.from({ length: displayedAvatarCount }, (_, index) => (
        <Avatar key={index} className={`border-2 border-white -ml-2 w-8 h-8 ${index === 0 ? "ml-0" : ""}`}>
          <AvatarImage
            src="https://github.com/shadcn.png" // Generic avatar image
            alt={`user ${index + 1}`}
          />
          <AvatarFallback>U</AvatarFallback> {/* Generic fallback */}
        </Avatar>
      ))}
      {remaining > 0 && <span className="relative z-10 flex items-center justify-center w-8 h-8 -ml-2 rounded-full bg-gray-300 text-gray-600 border-2 border-white text-xs">+{remaining}</span>}
    </div>
  );
}
