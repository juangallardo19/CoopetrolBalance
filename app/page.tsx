import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import WhatIsBalanceSocial from '@/components/WhatIsBalanceSocial';
import Coopetrol from '@/components/Coopetrol';
import SevenPrinciples from '@/components/SevenPrinciples';
import RadarChartSection from '@/components/RadarChart';
import ImpactSection from '@/components/ImpactSection';
import BenefitsStats from '@/components/BenefitsStats';
import ODS from '@/components/ODS';
import Conclusions from '@/components/Conclusions';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen" style={{ background: '#ffffff', color: '#1a2a1a' }}>
      <Navbar />
      <section id="inicio">
        <Hero />
      </section>
      <section id="que-es">
        <WhatIsBalanceSocial />
      </section>
      <section id="coopetrol">
        <Coopetrol />
      </section>
      <section id="principios">
        <SevenPrinciples />
      </section>
      <section id="resultados">
        <RadarChartSection />
      </section>
      <section id="impacto">
        <ImpactSection />
      </section>
      <BenefitsStats />
      <section id="ods">
        <ODS />
      </section>
      <section id="conclusiones">
        <Conclusions />
      </section>
      <Footer />
    </main>
  );
}
