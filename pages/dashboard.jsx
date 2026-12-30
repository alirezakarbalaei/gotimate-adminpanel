import Wallet from '@/components/Wallet'
import {ProjectsExcerpt} from '@/components/Projects'
import { LastQuestionaries } from '@/components/Questionary'
import Statistics from '@/components/Statistics'


const Dashboard = () => {

  return (
    <>
      <Wallet />
      <ProjectsExcerpt />
      <LastQuestionaries />
      <Statistics />
    </>
  )
}

export default Dashboard