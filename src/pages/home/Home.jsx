import { Banner } from '../../widgets/homeSections/banner/Banner';
import './Home.sass';

export const Home = () => {
  return (
    <div>
        <h1 className='home-title'>Do it <strong className='home-important'>right</strong></h1>
        <Banner/>
    </div>
  )
}
