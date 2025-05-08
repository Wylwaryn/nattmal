import Intro from "../components/intro"
import Festivals from "../components/festivals"
// import Partners from "../components/partners"
import TicketsOffice from "../components/ticketsOffice";

interface HomeProps {
    onNavigate: (page: string) => void;
    onBuy: (page: number) => void;
  }

const Home = ({ onNavigate, onBuy }: HomeProps) => {
    return (
        <>
            <div id="home">
                <Intro />
                <Festivals onNavigate={onNavigate} />
                <TicketsOffice onBuy={onBuy} />
            {/* <Partners /> */}
            </div>
        </>
    )
}

export default Home