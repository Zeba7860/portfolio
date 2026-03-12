import { Layout } from '@/layout';
import {
  Hero,
  About,
  Experience,
  Projects,
  Customia,
  Skills,
  Contact,
} from '@/sections';

export default function Home() {
  return (
    <Layout>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Customia />
      <Skills />
      <Contact />
    </Layout>
  );
}
