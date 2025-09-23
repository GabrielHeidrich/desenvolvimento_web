import './App.css'
import Header from './components/Header'
import Navigation from './components/Navigation'
import Article from './components/Article'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'

import imagemPost from './assets/image.png'

export default function App() {
  const post = {
    titulo: "Descobrindo as Praias do Nordeste",
    autor: "João Silva",
    data: "2024-08-15",
    conteudo: [
      "O Nordeste brasileiro é conhecido por suas belezas naturais, águas cristalinas e uma cultura acolhedora. Neste post, compartilho minhas experiências pelas praias mais encantadoras da região.",
      "De Jericoacoara a Porto de Galinhas, cada destino tem sua magia única. Prepare-se para mergulhar em paisagens paradisíacas, provar sabores locais e conhecer tradições que tornam o Nordeste um lugar inesquecível."
    ],
    imagem: imagemPost,
    legenda: "Vista deslumbrante de uma praia nordestina ao pôr do sol."
  }

  const linksRelacionados = [
    "10 Dicas para Viajar Econômico",
    "Os Melhores Restaurantes do Nordeste",
    "Como Montar seu Roteiro de Viagem"
  ]

  return (
    <div className="container">
      <Header />
      <Navigation />
      <main className="main">
        {/* Passando as props do post para o componente Article */}
        <Article
          titulo={post.titulo}
          autor={post.autor}
          data={post.data}
          conteudo={post.conteudo}
          imagem={post.imagem}
          legenda={post.legenda}
        />
        <Sidebar posts={linksRelacionados} />
      </main>
      <Footer />
    </div>
  )
}
