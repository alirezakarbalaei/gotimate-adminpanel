import Wallet from '@/components/Wallet'
import {ProjectsExcerpt} from '@/components/Projects'
import { LastQuestionaries } from '@/components/Questionary'
import Statistics from '@/components/Statistics'


const dashboard = () => {

  return (
    <>
      <Wallet />
      <ProjectsExcerpt />
      <LastQuestionaries />
      <Statistics />
    </>
  )
}

export default dashboard