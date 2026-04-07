import { ArrowButton } from "./ArrowButton"
import { AvatarStack } from "./AvatarStack"
import { FOOTER_CONTENT } from "../data/footer.data"

export function StudentCard() {
  return (
    <div
      className="flex items-center justify-between gap-4 rounded-2xl px-5 py-4 min-w-67.5 max-w-80 w-full"
      style={{ background: "#2466F2" }}
    >
      <div className="flex flex-col gap-2">
        <AvatarStack />
        <p className="footer-join-text text-white text-[14px] font-medium leading-snug">
          {FOOTER_CONTENT.joinText}
        </p>
      </div>
      <ArrowButton />
    </div>
  )
}
