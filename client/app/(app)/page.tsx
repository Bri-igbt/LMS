import HeroSection from "@/app/components/Home/Hero"
import FeaturedCourses from "@/app/components/Home/FeaturedCourses"
import FaqSection from "@/app/components/Home/FaqSection"
import CTA from "@/app/components/Home/CTA"


const page = () => {
  return (
    <div className="bg-white text-secondary">
      <HeroSection />
      <FeaturedCourses />
      <FaqSection />
      <CTA />
    </div>
  )
}

export default page