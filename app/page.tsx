import Hero from '@/components/Hero';
import Appreciation from '@/components/Appreciation';
import Languages from '@/components/Languages';
import Reasons from '@/components/Reasons';
import Tribute from '@/components/Tribute';
import Promises from '@/components/Promises';
import FinalNote from '@/components/FinalNote';
import FloatingWords from '@/components/FloatingWords';
import FloatingHearts from '@/components/FloatingHearts';

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden selection:bg-rose-200 selection:text-rose-900">
      <FloatingWords />
      <FloatingHearts />
      
      <div className="relative z-10">
        <Hero />
        <Appreciation />
        <Languages />
        <Reasons />
        <Tribute />
        <Promises />
        <FinalNote />
      </div>
    </main>
  );
}
