import Hero from '../components/Hero'
import OurServices from '../components/OurServices'
import AboutPreview from '../components/AboutPreview'
import Horizontal from '../components/Horizontal'
import LookBuilder from '../components/LookBuilder'
import BridalEdit from '../components/BridalEdit'
import GalleryPreview from '../components/GalleryPreview'
import ReviewsSection from '../components/ReviewsSection'

export default function Home() {
  return (
    <>
      <Hero />
      <OurServices />
      <AboutPreview />
      <Horizontal />
      <LookBuilder />
      <BridalEdit />
      <GalleryPreview />
      <ReviewsSection />
    </>
  )
}
