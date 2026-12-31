import Veil from '@/components/Veil'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Membership from '@/components/Membership'
import Location from '@/components/Location'
import Belief from '@/components/Belief'
import Footer from '@/components/Footer'

export default function Page() {
  return (
    <>
      <Veil />
      <Nav />
      <main id="top" tabIndex={-1}>
        <Hero />
        <About />
        <Membership />
        <Location />
        <Belief />
      </main>
      <Footer />
    </>
  )
}
