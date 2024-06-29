import ClientSection from '@/components/ClientSection'
import Contact from '@/components/Contact'
import DescriptionSection from '@/components/DescriptionSection'
import DropDownSection from '@/components/DropDownSection'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import HelpSection from '@/components/HelpSection'
import Hurry from '@/components/Hurry'
import Navbar from '@/components/Navbar'
import OurDriver from '@/components/OurDriver'
import PhoneCallSection from '@/components/PhoneCallSection'
import ReviewSection from '@/components/ReviewSection'
import ServiceSection from '@/components/ServicesSection'
import VideoSection from '@/components/VideoSection'
import WhySection from '@/components/WhySection'
import { Rambla } from 'next/font/google'
import Head from 'next/head'
import img from "../public/assets/car-image/Car Shipping Carrier.png";
import Image from 'next/image'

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
        <Hurry />
        <OurDriver />
        <ClientSection />
        <PhoneCallSection />
        <ServiceSection />
        <WhySection />
        <ReviewSection />
        <HelpSection />
        <div className="bg-gradient-to-b from-gray-800  to-blue-900 pt-20">
          <Image
            className="mx-auto"
            src={img}
            alt="cars"
            loading="eager"
            priority="true" />
        </div>
        <Footer />
      </main>
    </>

  )
}