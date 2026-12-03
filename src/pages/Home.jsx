import Hero from '../components/home/Hero';
import Marquee from '../components/home/Marquee';
import Categories from '../components/home/Categories';
import Featured from '../components/home/Featured';
import Steps from '../components/home/Steps';
import Editorial from '../components/home/Editorial';
import Testimonials from '../components/home/Testimonials';
import Cta from '../components/home/Cta';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Categories />
      <Featured />
      <Steps />
      <Editorial />
      <Testimonials />
      <Cta />
    </>
  );
}
