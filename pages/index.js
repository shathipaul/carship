import ClientSection from '@/components/ClientSection'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import HelpSection from '@/components/HelpSection'
import Navbar from '@/components/Navbar'
import PhoneCallSection from '@/components/PhoneCallSection'
import ReviewSection from '@/components/ReviewSection'
import ServiceSection from '@/components/ServicesSection'
import VideoSection from '@/components/VideoSection'
import WhySection from '@/components/WhySection'
import { Roboto } from 'next/font/google'
import Head from 'next/head'

const roboto = Roboto({
  weight: ['400', '500', '700'],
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
      </Head>
      <main
        className={`bg-black font-sans pt-5 text-white ${roboto.className}`}
      >
        <Navbar />
        <Header />
        <VideoSection />
        <ClientSection />
        <PhoneCallSection />
        <ServiceSection />
        <WhySection />
        <ReviewSection />
        <HelpSection />
        <div className="bg-gradient-to-b from-gray-800 h-16 to-blue-900"></div>
        <Footer />
      </main>
    </>

  )
}