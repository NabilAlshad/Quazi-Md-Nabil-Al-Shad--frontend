import * as React from "react"
import { Play } from "lucide-react"
import { cn } from "../../utils/cn"

export interface VideoPlayerProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  poster?: string;
}

const VideoPlayer = React.forwardRef<HTMLDivElement, VideoPlayerProps>(
  ({ className, src, poster, ...props }, ref) => {
    return (
      <div 
        ref={ref} 
        className={cn("relative flex items-center justify-center overflow-hidden rounded-xl bg-black/10 aspect-video group", className)}
        {...props}
      >
        {poster ? (
          <img src={poster} alt="Video thumbnail" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <span className="text-muted-foreground">Video Placeholder</span>
          </div>
        )}
        
        {/* Play Overlay */}
        <div className="absolute inset-0 flex items-center justify-center group-hover:bg-black/10 transition-colors cursor-pointer">
          <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white shadow-xl hover:scale-105 transition-transform">
            <Play className="h-8 w-8 ml-1 text-primary" fill="currentColor" />
          </div>
        </div>

        {/* Pseudo Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30">
          <div className="h-full bg-primary w-1/3" />
        </div>
      </div>
    )
  }
)
VideoPlayer.displayName = "VideoPlayer"

export { VideoPlayer }
