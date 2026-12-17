import { Header } from '@/components/organisms/Header/Header'
import { Hero } from '@/components/organisms/Hero/Hero'
import { Symptoms } from '@/components/organisms/Symptoms/Symptoms'
import { Help } from '@/components/organisms/Help/Help'
import { Steps } from '@/components/organisms/Steps/Steps'
import { Articles } from '@/components/organisms/Articles/Articles'
import { Final } from '@/components/organisms/Final/Final'
import { Footer } from '@/components/organisms/Footer/Footer'

/** Лендинг Stage — секции в порядке макета «Stage · Сайт v2 · 1440» */
export default function App() {
  return (
    <div className="page">
      <Header />
      <main>
        <Hero />
        <Symptoms />
        <Help />
        <Steps />
        <Articles />
        <Final />
      </main>
      <Footer />
    </div>
  )
}
