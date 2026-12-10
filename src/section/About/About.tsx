import { FaPython } from 'react-icons/fa';
import {
  SiAutocad,
  SiAutodeskrevit,
  SiGoogleearth,
  SiQgis,
} from 'react-icons/si';
import { TbBrandAdobe } from 'react-icons/tb';
import Section from '../../components/layout/Section/Section';
import classes from './About.module.css';

const TOOLS = [
  { name: 'AutoCAD', Icon: SiAutocad },
  { name: 'QGIS', Icon: SiQgis },
  { name: 'Revit', Icon: SiAutodeskrevit },
  { name: 'Google Earth', Icon: SiGoogleearth },
  { name: 'Python', Icon: FaPython },
  { name: 'Pacote Adobe', Icon: TbBrandAdobe },
] as const;

const About = () => {
  return (
    <Section
      id="sobre"
      surface="secondary"
      title="Sobre mim">
        
      <div className={classes.about_grid}>
        <article className={classes.about_me}>
          <h3>Carreira &amp; Trajetória</h3>
          <div className={classes.desc}>
            <p>
              Sou Arquiteta e Urbanista (formação pela Universidade São
              Francisco, dez/2026) com mais de 2 anos de experiência prática na
              intersecção entre gestão de obras, licenciamento urbanístico e
              análise territorial orientada a dados. Minha base técnica em
              Eletrotécnica (ETEC Bento Quirino) complementa minha formação com
              uma leitura precisa e interdisciplinar de projetos e instalações
              prediais. Minha trajetória une a rotina de canteiro de obras, a
              tramitação junto a órgãos públicos e o planejamento urbano:
            </p>
            <ul className={classes.exp_list}>
              <li>
                <strong>Obras e Arquitetura Pública:</strong> Acompanhamento
                diário de reformas, controle de cronogramas físicos e qualidade
                executiva, além da elaboração de 6 laudos periciais e cautelares
                de vizinhança. Conduzi também levantamentos cadastrais
                (As-Built) e relatórios técnicos em 4 unidades escolares
                municipais para adequação predial.
              </li>
              <li>
                <strong>Licenciamento e Viabilidade:</strong> Desenvolvimento de
                estudos urbanísticos e ambientais, conduzindo 8 processos junto
                a órgãos públicos com foco na conformidade legal e uso do solo.
              </li>
              <li>
                <strong>Planejamento Urbano e Geoprocessamento:</strong>{' '}
                Pesquisa territorial e produção cartográfica em QGIS e AutoCAD
                para leitura de uso do solo, patrimônio e vazios urbanos.
              </li>
            </ul>
          </div>
        </article>

        <article className={classes.apps_container}>
          <h3>Ferramentas &amp; Softwares</h3>
          <div className={classes.apps_grid}>
            {TOOLS.map(({ name, Icon }) => (
              <div key={name} className={classes.sw_container}>
                <span className={classes.sw_icon}>
                  <Icon size={22} />
                </span>
                <span>{name}</span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </Section>
  );
};

export default About;
