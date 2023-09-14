import ClientSection from '@/components/ClientSection'
import DescriptionSection from '@/components/DescriptionSection'
import DropDownSection from '@/components/DropDownSection'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import HelpSection from '@/components/HelpSection'
import Navbar from '@/components/Navbar'
import PhoneCallSection from '@/components/PhoneCallSection'
import ReviewSection from '@/components/ReviewSection'
import ServiceSection from '@/components/ServicesSection'
import VideoSection from '@/components/VideoSection'
import WhySection from '@/components/WhySection'
import { Rambla } from 'next/font/google'
import Head from 'next/head'

export const rambla = Rambla({
  weight: ['700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
})

export default function Home() {

  return (
    <>
      <Head>
        <title>Car Shipping Quotes | CarShip.com</title>
        <meta
          name="description"
          content="Your page description goes here."
        />

        {/* <script src="https://maps.googleapis.com/maps/api/js?key=AIzaSyDZLB0fWDwJaAiNonHWeTuiElj3as5ZiIo&libraries=places&callback=initMap" async></script> */}
      </Head>
      <main
        className={` font-sans text-white `}
      >
        <Navbar />
        <Header />
        <DropDownSection />
        <DescriptionSection />
        {/* <VideoSection /> */}
        {/* <ClientSection /> */}
        {/* <PhoneCallSection /> */}
        {/* <ServiceSection /> */}
        {/* <WhySection /> */}
        {/* <ReviewSection /> */}
        {/* <HelpSection /> */}
        {/* <div className="bg-gradient-to-b from-gray-800 h-16 to-blue-900"></div> */}
        <Footer />
      </main>
    </>

  )
}