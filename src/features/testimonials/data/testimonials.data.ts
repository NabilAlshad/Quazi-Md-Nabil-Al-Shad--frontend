import type {
  TestimonialSlide,
  TestimonialsContent,
} from "../types/testimonials.types"

export const TESTIMONIALS_CONTENT: TestimonialsContent = {
  badgeText: "Testimonials",
  headingLines: [
    "Real Results from",
    "Real People",
  ],
  joinText: "Join with 5K other students",
  previousAriaLabel: "Previous",
  nextAriaLabel: "Next",
}

export const TESTIMONIAL_SLIDES: TestimonialSlide[] = [
  {
    id: 1,
    type: "text",
    name: "Alex Carter",
    role: "Freelance Designer",
    avatar: "/assets/images/img1.jpg",
    text: "As someone who juggles multiple projects, staying focused was always a challenge. This course gave me the tools to cut through distractions and work with absolute clarity. My productivity has never been better!",
  },
  {
    id: 2,
    type: "video",
    name: "Daniel Foster",
    role: "Content creator",
    avatar: "/assets/images/img2.jpg",
    bgImage: "/assets/images/img3.jpg",
  },
  {
    id: 3,
    type: "text",
    name: "Mark Davidson",
    role: "Software Developer",
    avatar: "/assets/images/img4.jpg",
    text: "I never realized how much distractions were holding me back. After applying the deep work techniques, I feel more in control of my time and energy. My efficiency has doubled!",
  },
  {
    id: 4,
    type: "video",
    name: "Tom David",
    role: "Entrepreneur",
    avatar: "/assets/images/img5.jpg",
    bgImage: "/assets/images/img6.jpg",
  },
  {
    id: 5,
    type: "text",
    name: "James Wilson",
    role: "Entrepreneur",
    avatar: "/assets/images/img7.jpg",
    text: "Procrastination was my biggest enemy until I took this course. The strategies taught are actionable and have skyrocketed my accountability.",
  },
]
