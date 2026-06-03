import { useState, useCallback } from 'react'
import type { Team } from './types'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Countdown from './components/Countdown'
import About from './components/About'
import Groups from './components/Groups'
import Teams from './components/Teams'
import TeamModal from './components/TeamModal'
import Legends from './components/Legends'
import Simulator from './components/Simulator'
import History from './components/History'
import Footer from './components/Footer'

export default function App() {
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null)

  const openModal = useCallback((team: Team) => {
    setSelectedTeam(team)
    document.body.style.overflow = 'hidden'
  }, [])

  const closeModal = useCallback(() => {
    setSelectedTeam(null)
    document.body.style.overflow = ''
  }, [])

  return (
    <>
      <Nav />
      <Hero />
      <main id="main-content">
        <Countdown />
        <About />
        <Groups onTeamClick={openModal} />
        <Teams onTeamClick={openModal} />
        <Legends />
        <Simulator />
        <History />
      </main>
      <Footer />
      {selectedTeam && <TeamModal team={selectedTeam} onClose={closeModal} />}
    </>
  )
}
