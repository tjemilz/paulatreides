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
            <span className="title-line">ATRÉIDES</span>
          </h1>
          <p className="subtitle">Muad'Dib • Kwisatz Haderach • Empereur de l'Univers Connu</p>
        </div>
        <div className="sand-divider"></div>
      </header>

      {/* Biography Content */}
      <main className="content">
        <section className="bio-section">
          <h2 className="section-title">Les Origines</h2>
          <div className="text-content">
            <p>
              Né en 10191 après la fondation de la Guilde Spatiale, Paul Atréides est le fils du Duc Leto Atréides 
              et de Dame Jessica, concubine du Duc et membre du Bene Gesserit. Élevé sur la planète océanique de 
              Caladan, Paul reçoit une éducation princière, formé aux arts du combat par Gurney Halleck et Duncan Idaho, 
              ainsi qu'aux sciences mentales par Thufir Hawat, Mentat de la Maison Atréides.
            </p>
            <p>
              Sa mère, en désobéissant aux ordres du Bene Gesserit qui souhaitaient une fille, lui transmet 
              secrètement les enseignements de la Voix et d'autres pratiques réservées aux sœurs. Cette décision 
              façonnera le destin de l'univers entier.
            </p>
          </div>
        </section>

        <section className="bio-section">
          <h2 className="section-title">L'Arrivée sur Arrakis</h2>
          <div className="text-content">
            <p>
              En 10191, l'Empereur Padishah Shaddam IV ordonne à la Maison Atréides de quitter Caladan pour 
              prendre le contrôle d'Arrakis, la planète désertique également connue sous le nom de Dune. Cette 
              planète est l'unique source de l'Épice Gériatrique, la substance la plus précieuse de l'univers, 
              essentielle aux voyages spatiaux et à la longévité.
            </p>
            <p>
              Ce transfert de fief est en réalité un piège orchestré par l'Empereur et le Baron Vladimir Harkonnen, 
              ancien maître d'Arrakis et ennemi juré des Atréides. Peu après leur arrivée, les Harkonnen attaquent 
              avec le soutien des terribles Sardaukar, les troupes d'élite de l'Empereur.
            </p>
          </div>
        </section>

        <section className="bio-section">
          <h2 className="section-title">La Transformation</h2>
          <div className="text-content">
            <p>
              Après la chute de la Maison Atréides et la mort de son père, Paul et sa mère trouvent refuge 
              auprès des Fremen, le peuple du désert d'Arrakis. Les Fremen reconnaissent en Paul les signes 
              du Mahdi, le messie prophétisé par leurs légendes, plantées des siècles plus tôt par la 
              Missionaria Protectiva du Bene Gesserit.
            </p>
            <p>
              Paul prend le nom de Muad'Dib, inspiré de la souris du désert qui s'adapte et survit dans 
              les conditions les plus hostiles. Il maîtrise l'art de chevaucher les vers des sables géants, 
              les Shai-Hulud, créateurs de l'Épice. Son exposition continue à l'Épice éveille ses capacités 
              de prescience, lui permettant de voir les multiples futurs possibles.
            </p>
          </div>
        </section>

        <section className="bio-section">
          <h2 className="section-title">Le Kwisatz Haderach</h2>
          <div className="text-content">
            <p>
              Paul découvre qu'il est le Kwisatz Haderach, l'Être Suprême que le Bene Gesserit tentait 
              de créer depuis des millénaires à travers un programme d'élevage sélectif. Cette mutation 
              génétique lui permet d'accéder à la mémoire ancestrale complète, incluant les lignées 
              masculine et féminine - un exploit impossible pour les Révérendes Mères.
            </p>
            <p>
              En buvant l'Eau de Vie, le poison mortel transformé par une Révérende Mère mourante, Paul 
              transcende ses limites humaines. Sa conscience s'étend à travers l'espace et le temps, 
              lui révélant le Sentier d'Or - le chemin étroit qui mène à la survie de l'humanité à travers 
              des millénaires de souffrance.
            </p>
          </div>
        </section>

        <section className="bio-section">
          <h2 className="section-title">Le Jihad</h2>
          <div className="text-content">
            <p>
              Menant les Fremen, guerriers les plus redoutables de l'univers, Paul lance une guerre sainte 
              qui balaie la galaxie. En l'espace de douze ans, son Jihad conquiert l'univers connu, renversant 
              l'Empereur Shaddam IV et exterminant les Harkonnen. Paul épouse la princesse Irulan, fille de 
              l'Empereur déchu, consolidant ainsi sa position comme nouvel Empereur.
            </p>
            <p>
              Cependant, malgré ses efforts pour contenir la violence, le Jihad qu'il a déclenché coûte la 
              vie à 61 milliards d'êtres humains à travers l'univers. Paul se trouve prisonnier de sa propre 
              prescience, incapable de dévier du chemin qu'il a lui-même vu et qui mène à cette horreur.
            </p>
          </div>
        </section>

        <section className="bio-section">
          <h2 className="section-title">L'Héritage</h2>
          <div className="text-content">
            <p>
              L'histoire de Paul Atréides est celle d'une tragédie classique - un héros aux capacités 
              surhumaines, piégé par ses propres visions et les attentes messianiques d'un peuple. Son 
              règne transforme à jamais l'équilibre du pouvoir dans l'univers, mais au prix d'un océan 
              de sang et de la perte de sa propre humanité.
            </p>
            <p>
              Le nom de Muad'Dib résonnera à travers les âges comme celui d'un libérateur et d'un tyran, 
              d'un prophète et d'un destructeur. Son histoire pose l'éternelle question : le pouvoir absolu 
              peut-il jamais servir le bien, même entre les mains du plus prescient des hommes ?
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="quote-section">
          <blockquote className="quote">
            "Je dois ne pas craindre. La peur tue l'esprit. La peur est la petite mort 
            qui conduit à l'oblitération totale. J'affronterai ma peur. Je lui permettrai 
            de passer sur moi, au travers de moi. Et lorsqu'elle sera passée, je tournerai 
            mon œil intérieur sur son chemin. Et là où elle sera passée, il n'y aura plus rien. 
            Rien que moi."
          </blockquote>
          <cite>— La Litanie contre la Peur, Bene Gesserit</cite>
        </div>
      </footer>
    </div>
  )
}

export default App
