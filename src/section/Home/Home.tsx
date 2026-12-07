import profile from '../../assets/nicoly.webp';
import profile400 from "../../assets/nicoly-400.webp";

import { BsCircleFill } from "react-icons/bs";


import classes from './Home.module.css';
import { Button } from '../../components/ui';

const Home = () => {
  return (
    <main className={classes.home_main}>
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
            <aside className={classes.right_side}>
                <div className={classes.status_badge}>
                  <span className={classes.green_dot}><BsCircleFill size={12} /></span>
                    <p className={classes.text_badge}>Disponível para projetos e consultorias</p>
                </div>
                <div className={classes.name_profession}>
                  <h2 className={classes.name}>Nicoly da Silva Souza</h2>
                  <h4 className={classes.profession}>Arquiteta e Urbanista</h4>
                </div>
                <div className={classes.desc_container}>
                  <p className={classes.desc}>Desenvolvimento de mapas topográficos, análises urbanas e análise de dados censitários.</p>
                </div>
                <div className={classes.buttons_action}>
                  <Button title='Ver projetos' />
                  <Button title='Fale comigo' variant='secondary' />
                </div>
            </aside>
        </main>
  )
}

export default Home
