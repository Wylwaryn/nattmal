import Intro from "../components/intro"
import Festivals from "../components/festivals"
// import Partners from "../components/partners"
// import TicketsOffice from "../components/tickets"

interface HomeProps {
    onNavigate: (page: string) => void;
  }

const Home = ({ onNavigate }: HomeProps) => {
    return (
        <>
            <div id="home">
                <Intro />
                <Festivals onNavigate={onNavigate} />
            {/* <TicketsOffice /> */}
            {/* <Partners /> */}
            </div>
        </>
    )
}

export default Home