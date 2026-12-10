import { BsCircleFill } from 'react-icons/bs';
import profile from '../../assets/nicoly.webp';
import profile400 from '../../assets/nicoly-400.webp';
import Section from '../../components/layout/Section/Section';
import { Button } from '../../components/ui';
import classes from './Home.module.css';

const Home = () => {
  return (
    <Section
      id="home"
      surface="primary"
      borderTop={false}
      className={classes.home_section}>

      <div className={classes.home_grid}>
        <picture className={classes.profile_picture}>
          <img
            src={profile}
            srcSet={`${profile400} 400w, ${profile} 683w`}
            sizes="(min-width: 1024px) 420px, (min-width: 768px) 42vw, 68vw"
            alt="Retrato de Nicoly"
            width={683}
            height={911}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className={classes.profile_image}/>
        </picture>

        <div className={classes.right_side}>
          <div className={classes.status_badge}>
            <span className={classes.green_dot}>
              <BsCircleFill size={10} />
            </span>
            <p className={classes.text_badge}>
              Disponível para projetos e consultorias
            </p>
          </div>

          <div className={classes.name_profession}>
            <h1 className={classes.name}>Nicoly Silva de Souza</h1>
            <p className={classes.profession}>Arquiteta e Urbanista</p>
          </div>

          <div className={classes.desc_container}>
            <p className={classes.desc}>
              Desenvolvimento de mapas topográficos, análises urbanas e análise
              de dados censitários.
            </p>
          </div>

          <div className={classes.buttons_action}>
            <Button title="Ver projetos" href="#projetos" />
            <Button title="Fale comigo" variant="secondary" href="#contato" />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Home;
