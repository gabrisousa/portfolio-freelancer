import { useState, useEffect } from 'react'
import { motion } from "framer-motion";
import React from 'react'

// Imagens
import Logo from './assets/Logo.png'
import Logo2 from './assets/Logo2.png'
import FotoPerfil from './assets/foto.png'
import FotoProjeto1 from './assets/Imagem-projeto1.png'
import FotoProjeto2 from './assets/Imagem-projeto2.png'
import FotoProjeto3 from './assets/Imagem-projeto3.png'
import FotoProjeto4 from './assets/Imagem-projeto4.png'
import VideoFundo from './assets/videoFundo.mp4'
import ReactIcon from "./assets/react.svg";
import NodeIcon from "./assets/nodejs.svg";
import JavaIcon from "./assets/javascript.svg";
import ViteIcon from "./assets/vitejs.svg";
import StyledIcon from "./assets/styledcomponents.svg";
import FrameIcon from "./assets/framer-motion-white.svg";
import ExpressIcon from "./assets/express-white.svg";
import MongoIcon from "./assets/mongodb.svg";
import HTMLIcon from "./assets/html5.svg";
import CSSIcon from "./assets/css3.svg";








// Styled Components
import { 
  CaixaPrincipal, Header, ImagemLogo, LogoImg, Menu , LinkMenu, 
  IconesContato, IconesCont, IconeReact, NomeG, Sobre, 
  CaixaTextoSobre, TituloSobre, TextoSobre, CaixaSobre, Projetos, 
  Projeto, FotoP1, Projeto1, CaixaVideo, TecnologiasP1, 
  TecnologiasP3, Contatos, Form, Footer, Logo2Img, CaixaContatos, 
  Serviços, ServiçosTitulo, ServiçosDescrição, ListaServiços,
  Nome, Inicio, Descricao, Foto, FotoImg, CaixaProjeto
} from './Styles'

// Ícones
import { FaReact, FaLinkedin, FaGithub, FaWhatsapp, FaBars, FaTimes } from 'react-icons/fa'

// Componentes extras
import { IconCloud } from '../iconClould'
import ScrollToTopButton from "./ScrollToTopButton";
import { Hamburger } from 'lucide-react';

// Animações
const variants = {
  hidden: { opacity: 0, x: 100 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const variants2 = {
  hidden: { opacity: 0, x: -100 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const menuVariants = {
  closed: {
    x: "100%", // fora da tela (direita)
    transition: { duration: 0.4, ease: "easeInOut" }
  },
  open: {
    x: 0, // entra
    transition: { duration: 0.4, ease: "easeInOut" }
  }
};

// Ícones nuvem
const slugs = [ 'javascript', 'react', 'html5', 'css3', 'git', 'github' ];

function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [open, setOpen] = useState(false);

  const toggleMenu = () => {
    setOpen(!open);
  };

  function onSubmit(e) {
    e.preventDefault();
    e.stopPropagation();

    fetch("https://formcarry.com/s/dZVaWyGSYji", {
      method: 'POST',
      headers: { 
        "Accept": "application/json", 
        "Content-Type": "application/json" 
      },
      body: JSON.stringify({ name, email, message })
    })
    .then(response => response.json())
    .then(response => {
      if (response.code === 200) {
        alert("We received your submission, thank you!");
      } else {
        setError(response.message)
      }
    })
    .catch(error => {
      setError(error.message ? error.message : error);
    });
  }

  return (
    <>
      <CaixaPrincipal>
        {/* HEADER */}
        <Header>
      <ImagemLogo>
        <LogoImg src={Logo} alt="Logo" />
        <Nome>Sousa Dev</Nome>
      </ImagemLogo>
       <div className="hamburger" onClick={toggleMenu}>
       {open ? <FaTimes size={28} /> : <FaBars size={28} />}
        </div>


      {/* Menu */}
      <Menu
      variants={menuVariants}
      initial="closed"
      animate={window.innerWidth > 1024 ? "open" : open ? "open" : "closed"}
      >
        <LinkMenu href="#sobre" onClick={() => setOpen(false)}>SOBRE</LinkMenu>
        <LinkMenu href="#projetos" onClick={() => setOpen(false)}>PROJETOS</LinkMenu>
        <LinkMenu href="#servicos" onClick={() => setOpen(false)}>SERVIÇOS</LinkMenu>
        <LinkMenu href="#contato" onClick={() => setOpen(false)}>
          <button>Contato</button>
        </LinkMenu>
      </Menu>
    </Header>

        {/* INÍCIO */}
        <Inicio>
          <CaixaVideo>
            <video src={VideoFundo} autoPlay loop muted></video>
          </CaixaVideo>

          <motion.div variants={variants} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <Descricao>
              <NomeG>Gabriel Sousa</NomeG>
              <h2><span>&lt;Desenvolvedor Freelancer/&gt;</span></h2>
              <p>
                Desenvolvedor front-end especializado em criar<br /> 
                experiências digitais rápidas, responsivas e atrativas.
              </p>
              <IconeReact><FaReact size={60} color="#61DBFB"/></IconeReact>
              <IconesContato>
                <IconesCont href="https://linkedin.com/in/gabriel-sousa-264abb191"><FaLinkedin/></IconesCont>
                <IconesCont href="https://github.com/gabrisousa"><FaGithub/></IconesCont>
                <IconesCont href="https://wa.me/5511987146678"><FaWhatsapp/></IconesCont>
              </IconesContato>
            </Descricao>
          </motion.div>

          <motion.div variants={variants} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <Foto>
              <FotoImg src={FotoPerfil}/>
            </Foto>
          </motion.div>
        </Inicio>

        {/* SOBRE */}
        <motion.div variants={variants2} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          <Sobre id='sobre'>
            <CaixaSobre>
              <CaixaTextoSobre>
                <TituloSobre>Sobre</TituloSobre>
                <TextoSobre>
                  Bem Vindo(a) ao Sousa Dev. <br /><br />
                  Olá! Meu nome é Gabriel Sousa, sou desenvolvedor front-end<br /> 
                  apaixonado por criar experiências digitais rápidas, responsivas<br /> 
                  e esteticamente atrativas. Tenho experiência em tecnologias<br /> 
                  como JavaScript, React, HTML e CSS. Adoro transformar<br /> 
                  ideias em interfaces funcionais e interativas, sempre focando<br /> 
                  na melhor experiência para o usuário. Além de codar, busco<br /> 
                  me atualizar constantemente e explorar novas ferramentas<br /> 
                  para entregar projetos de qualidade. Sou comprometido,<br /> 
                  criativo e sempre aberto a novos desafios, buscando soluções<br /> 
                  eficientes e elegantes para cada projeto.
                </TextoSobre>
              </CaixaTextoSobre>
              <div className="p-10">
                <IconCloud iconSlugs={slugs} />
              </div>
            </CaixaSobre>
          </Sobre>
        </motion.div>

        {/* SERVIÇOS */}
        <motion.div variants={variants} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          <Serviços id='servicos'>
            <ServiçosTitulo>O que posso fazer por você?</ServiçosTitulo>
            <ServiçosDescrição>
              Transformo ideias em sites modernos, rápidos e responsivos. Trabalho com<br /> 
              desenvolvimento front-end, criando experiências digitais que encantam e convertem.
            </ServiçosDescrição>
            <ListaServiços>
              <li><span>Landing Pages</span> – Páginas objetivas para gerar resultados.</li>
              <li><span>Sites Institucionais</span> – Presença online completa e profissional.</li>
              <li><span>UI/UX e Animações</span> – Experiências interativas e envolventes.</li>
              <li><span>Otimização de Performance</span> – Sites rápidos e eficientes.</li>
            </ListaServiços>
          </Serviços>
        </motion.div>

        <Projetos id='projetos'>
  <h1 className='Titulo-Projetos'>Projetos em Destaque</h1>
  <Projeto>

    <motion.div 
      variants={variants2} 
      initial="hidden" 
      whileInView="show" 
      viewport={{ once: true, amount: 0.2 }} 
    >
      <CaixaProjeto>
        <Projeto1>
          <FotoP1 className='FotoP1' src={FotoProjeto1} alt="Projeto 1"/>
          <div className='overlay1'>
            <h3>LR Materiais de Construção</h3>
            <a href="https://lrmateriaisdeconstrucao.com.br/" target="_blank">Ver site</a>
          </div>
        </Projeto1>
        <div className='Descrição'>
          <h1>LR Materiais de Construção – Site Institucional</h1>
          <p>
            Site institucional desenvolvido para a LR Materiais de Construção,<br />
com o objetivo de ampliar sua presença digital e facilitar o acesso<br />
dos clientes aos seus produtos e serviços. O projeto conta com uma<br />
interface moderna e responsiva, apresentação dos setores da empresa,<br />
integração com WhatsApp e Instagram, além de navegação interativa.<br />
Desenvolvido com foco em usabilidade, identidade visual, desempenho<br />
e experiência do usuário em diferentes dispositivos.
          </p>
          <TecnologiasP1>
            <img src= {ReactIcon} alt="React"/>
            <img src= {JavaIcon} alt="Java"/>
            <img src= {ViteIcon} alt="Vite"/>
            <img src= {StyledIcon} alt="Styled Components"/>
            <img src= {HTMLIcon} alt="HTML5"/>
            <img src= {CSSIcon} alt="CSS3"/>
          </TecnologiasP1>
        </div>
      </CaixaProjeto>
    </motion.div>

    <motion.div 
      variants={variants} 
      initial="hidden" 
      whileInView="show" 
      viewport={{ once: true, amount: 0.2 }} 
    >
      <CaixaProjeto>
        <Projeto1>
          <FotoP1 className='FotoP1' src={FotoProjeto2} alt="Projeto 1"/>
          <div className='overlay1'>
            <h3>Requiem Protocol</h3>
            <a href="https://requiem-protocol.netlify.app/" target="_blank">Ver site</a>
          </div>
        </Projeto1>
        <div className='Descrição'>
          <h1>Requiem Protocol – Sistema de Monitoramento e Segurança</h1>
          <p>
            Requiem Protocol é uma aplicação web full-stack inspirada no universo<br />
Resident Evil, desenvolvida para simular um sistema de monitoramento<br />
de ameaças e gerenciamento de segurança. O projeto conta com dashboard<br />
interativo, gerenciamento de alertas, autenticação e rotas protegidas.<br />
Sua interface combina elementos futuristas, animações e efeitos visuais,<br />
proporcionando uma experiência imersiva e demonstrando conhecimentos<br />
em desenvolvimento front-end, back-end e integração com APIs REST.
          </p>
          <TecnologiasP3>
            <img src= {ReactIcon} alt="React"/>
            <img src= {NodeIcon} alt="Node.js"/>
            <img src= {JavaIcon} alt="Java"/>
            <img src= {ViteIcon} alt="Vite"/>
            <img src= {StyledIcon} alt="Styled Components"/>
            <img src= {FrameIcon} alt="Framer Motion"/>
            <img src= {ExpressIcon} alt="Express"/>
            <img src= {MongoIcon} alt="MongoDB"/>
           
          </TecnologiasP3>
        </div>
      </CaixaProjeto>
    </motion.div>
    
    <motion.div 
      variants={variants2} 
      initial="hidden" 
      whileInView="show" 
      viewport={{ once: true, amount: 0.2 }} 
    >
      <CaixaProjeto>
        <Projeto1>
          <FotoP1 className='FotoP1' src={FotoProjeto3} alt="Projeto 1"/>
          <div className='overlay1'>
            <h3>BK TECK EQUIPAMENTOS</h3>
            <a href="" target="_blank">Ver site</a>
          </div>
        </Projeto1>
        <div className='Descrição'>
          <h1>BK TECK EQUIPAMENTOS - Soluções Inovadoras<br />para sua Empresa!</h1>
          <p>
            A BK Tech Equipamentos é uma empresa especializada em soluções<br />
             completas de segurança, proteção e equipamentos industriais. Com foco em<br />
              qualidade, tecnologia e confiabilidade, a BK Tech se dedica a fornecer<br />
               produtos e serviços que ajudam empresas a otimizar processos, garantir<br />
                a segurança dos colaboradores e manter ambientes de trabalho conformes<br />
                 com as normas técnicas vigentes.
          </p>
          <TecnologiasP3>
            <img src="https://img.icons8.com/?size=100&id=20909&format=png&color=000000"/>
            <img src="https://img.icons8.com/?size=100&id=21278&format=png&color=000000"/>
            <img src="https://img.icons8.com/?size=100&id=108784&format=png&color=000000"/>
          </TecnologiasP3>
        </div>
      </CaixaProjeto>
    </motion.div>


    <motion.div 
      variants={variants} 
      initial="hidden" 
      whileInView="show" 
      viewport={{ once: true, amount: 0.2 }} 
    >
      <CaixaProjeto>
        <Projeto1>
          <FotoP1 className='FotoP1' src={FotoProjeto4} alt="Projeto 2"/>
          <div className='overlay1'>
            <h3>Max Sales</h3>
            <a href="https://salesmax.com.br/" target="_blank">Ver site</a>
          </div>
        </Projeto1>
        <div className='Descrição'>
          <h1>MAX SALES - Adquira já seu plano com<br /> benefícios digitais exclusivos.</h1>
          <p>
            O Max Sales é uma plataforma digital que oferece planos de benefícios<br />
            exclusivos em entretenimento, saúde e bem-estar.<br />
            O projeto foi desenvolvido com foco em responsividade, performance<br />
            e experiência do usuário, integrando diversas marcas parceiras em um só lugar.
          </p>
          <TecnologiasP1>
            <img src="https://img.icons8.com/?size=256&id=13664&format=png"/>
          </TecnologiasP1>
        </div>
      </CaixaProjeto>
    </motion.div>

  </Projeto>
  
</Projetos>








        {/* CONTATO */}
        <motion.div variants={variants2} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          <Contatos id='contato'>
            <CaixaContatos>
              <div>
                <Logo2Img src={Logo2} alt="Logo" />
              </div>
              <Form>
                <h1>Contato</h1>
                <form onSubmit={(e) => onSubmit(e)}>
                  <div className="formcarry-block">
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Insira seu nome" />
                  </div>
                  <div className="formcarry-block">
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Insira seu email" />
                  </div>
                  <div className="formcarry-block">
                    <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Insira sua mensagem"></textarea>
                  </div>
                  <div className="formcarry-block">
                    <button type="submit">Enviar</button>
                  </div>
                </form>
                <p>Ou</p>
                <IconesContato>
                  <IconesCont href="https://linkedin.com/in/gabriel-sousa-264abb191"><FaLinkedin/></IconesCont>
                  <IconesCont href="https://github.com/gabrisousa"><FaGithub/></IconesCont>
                  <IconesCont href="https://wa.me/5511987146678"><FaWhatsapp/></IconesCont>
                </IconesContato>
              </Form>
            </CaixaContatos>
          </Contatos>
          <Footer>
            <p>Desenvolvido por Gabriel Sousa.</p>
          </Footer>
        </motion.div>

        <ScrollToTopButton />
      </CaixaPrincipal>
    </>
  )
}

export default App