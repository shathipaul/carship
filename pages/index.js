import ClientSection from '@/components/ClientSection'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Navbar from '@/components/Navbar'
import ReviewSection from '@/components/ReviewSection'
import ServiceSection from '@/components/ServicesSection'
import VideoSection from '@/components/VideoSection'
import WhySection from '@/components/WhySection'
import { Inter } from 'next/font/google'
import { san } from 'next/font/google'
import Head from 'next/head'

const inter = Inter({ subsets: ['latin'] })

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
        className={`bg-black font-sans pt-5 text-white ${inter.className}`}
      >
        <Navbar />
        <Header />
        <VideoSection />
        <ClientSection />
        <ServiceSection />
        <WhySection />
        <ReviewSection />
        <Footer />
      </main>
    </>

  )
}
