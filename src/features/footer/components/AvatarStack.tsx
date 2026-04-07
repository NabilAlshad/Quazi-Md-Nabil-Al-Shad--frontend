import Image from "next/image"
import { FOOTER_AVATARS } from "../data/footer.data"

export function AvatarStack() {
  return (
    <div className="flex items-center">
      {FOOTER_AVATARS.map((src, i) => (
        <div
          key={`${src}-${i}`}
          className="relative w-9 h-9 rounded-full border-2 border-[#2466F2] overflow-hidden"
          style={{ marginLeft: i === 0 ? 0 : -10, zIndex: FOOTER_AVATARS.length - i }}
        >
          <Image src={src} alt={`student ${i + 1}`} fill className="object-cover" />
        </div>
      ))}
    </div>
  )
}
