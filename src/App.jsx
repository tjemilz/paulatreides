import React from 'react'
import './App.css'

function App() {
  return (
    <div className="app">
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="main-title">
            <span className="title-line">PAUL</span>
            <span className="title-line">ATREIDES</span>
          </h1>
          <p className="subtitle">Muad'Dib • Kwisatz Haderach • Emperor of the Known Universe</p>
        </div>
        <div className="sand-divider"></div>
      </header>

      {/* Biography Content */}
      <main className="content">
        <section className="bio-section">
          <h2 className="section-title">The Origins</h2>
          <div className="text-content">
            <p>
              Born in the year 10191 after the founding of the Spacing Guild, Paul Atreides is the son of Duke Leto Atreides 
              and Lady Jessica, the Duke's concubine and a member of the Bene Gesserit. Raised on the ocean planet of 
              Caladan, Paul receives a princely education, trained in the arts of combat by Gurney Halleck and Duncan Idaho, 
              as well as in the mental sciences by Thufir Hawat, Mentat to House Atreides.
            </p>
            <p>
              His mother, disobeying the Bene Gesserit orders who wanted a daughter, secretly transmits to him 
              the teachings of the Voice and other practices reserved for the sisters. This decision 
              will shape the destiny of the entire universe.
            </p>
          </div>
        </section>

        <section className="bio-section">
          <h2 className="section-title">The Arrival on Arrakis</h2>
          <div className="text-content">
            <p>
              In 10191, Emperor Padishah Shaddam IV orders House Atreides to leave Caladan and 
              take control of Arrakis, the desert planet also known as Dune. This 
              planet is the sole source of the Geriatric Spice, the most precious substance in the universe, 
              essential for space travel and longevity.
            </p>
            <p>
              This fief transfer is actually a trap orchestrated by the Emperor and Baron Vladimir Harkonnen, 
              former master of Arrakis and sworn enemy of the Atreides. Shortly after their arrival, the Harkonnens attack 
              with the support of the terrible Sardaukar, the Emperor's elite troops.
            </p>
          </div>
        </section>

        <section className="bio-section">
          <h2 className="section-title">The Transformation</h2>
          <div className="text-content">
            <p>
              After the fall of House Atreides and the death of his father, Paul and his mother find refuge 
              among the Fremen, the desert people of Arrakis. The Fremen recognize in Paul the signs 
              of the Mahdi, the messiah prophesied by their legends, planted centuries earlier by the 
              Missionaria Protectiva of the Bene Gesserit.
            </p>
            <p>
              Paul takes the name Muad'Dib, inspired by the desert mouse that adapts and survives in 
              the most hostile conditions. He masters the art of riding the giant sandworms, 
              the Shai-Hulud, creators of the Spice. His continued exposure to the Spice awakens his abilities 
              of prescience, allowing him to see multiple possible futures.
            </p>
          </div>
        </section>

        <section className="bio-section">
          <h2 className="section-title">The Kwisatz Haderach</h2>
          <div className="text-content">
            <p>
              Paul discovers that he is the Kwisatz Haderach, the Supreme Being that the Bene Gesserit had been trying 
              to create for millennia through a selective breeding program. This genetic 
              mutation allows him to access the complete ancestral memory, including both the male 
              and female lineages - a feat impossible for the Reverend Mothers.
            </p>
            <p>
              By drinking the Water of Life, the deadly poison transformed by a dying Reverend Mother, Paul 
              transcends his human limits. His consciousness extends through space and time, 
              revealing to him the Golden Path - the narrow way that leads to humanity's survival through 
              millennia of suffering.
            </p>
          </div>
        </section>

        <section className="bio-section">
          <h2 className="section-title">The Jihad</h2>
          <div className="text-content">
            <p>
              Leading the Fremen, the most formidable warriors in the universe, Paul launches a holy war 
              that sweeps across the galaxy. Within twelve years, his Jihad conquers the known universe, overthrowing 
              Emperor Shaddam IV and exterminating the Harkonnens. Paul marries Princess Irulan, daughter of 
              the deposed Emperor, thus consolidating his position as the new Emperor.
            </p>
            <p>
              However, despite his efforts to contain the violence, the Jihad he has unleashed costs the 
              lives of 61 billion human beings throughout the universe. Paul finds himself prisoner of his own 
              prescience, unable to deviate from the path he himself has seen and which leads to this horror.
            </p>
          </div>
        </section>

        <section className="bio-section">
          <h2 className="section-title">The Legacy</h2>
          <div className="text-content">
            <p>
              The story of Paul Atreides is that of a classic tragedy - a hero with superhuman 
              abilities, trapped by his own visions and the messianic expectations of a people. His 
              reign forever transforms the balance of power in the universe, but at the cost of an ocean 
              of blood and the loss of his own humanity.
            </p>
            <p>
              The name Muad'Dib will resonate through the ages as that of both a liberator and a tyrant, 
              a prophet and a destroyer. His story raises the eternal question: can absolute power 
              ever serve the good, even in the hands of the most prescient of men?
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="quote-section">
          <blockquote className="quote">
            "I must not fear. Fear is the mind-killer. Fear is the little death 
            that brings total obliteration. I will face my fear. I will permit it 
            to pass over me and through me. And when it has gone past, I will turn 
            the inner eye to see its path. Where the fear has gone there will be nothing. 
            Only I will remain."
          </blockquote>
          <cite>— The Litany Against Fear, Bene Gesserit</cite>
        </div>
      </footer>
    </div>
  )
}

export default App
