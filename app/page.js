import SmoothScroll from '@/components/SmoothScroll';
import Loader from '@/components/Loader';
import Cursor from '@/components/Cursor';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Statement from '@/components/Statement';
import Lineup from '@/components/Lineup';
import Bento from '@/components/Bento';
import Store from '@/components/Store';
import Franchise from '@/components/Franchise';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Loader />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main id="top">
        <Hero />
        <Statement />
        <Lineup />
        <Bento />
        <Store />
        <Franchise />
      </main>
      <Footer />
      <Cursor />
    </>
  );
}
