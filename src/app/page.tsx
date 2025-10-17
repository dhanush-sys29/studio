import Header from '@/components/header';
import Hero from '@/components/sections/hero';
import Education from '@/components/sections/education';
import Experience from '@/components/sections/experience';
import Certifications from '@/components/sections/certifications';
import ImageFeed from '@/components/sections/image-feed';
import Contact from '@/components/sections/contact';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Education />
        <Experience />
        <Certifications />
        <ImageFeed />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
