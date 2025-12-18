import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { scrollToSection } from './utils/scrollToSection'
import { useLanguage } from './hooks/useLanguage'
import { Privacy } from './components/Privacy/Privacy'
import { Loading } from './components/Loading/Loading'
import { LanguageSelector } from './components/LanguageSelector/LanguageSelector'
import { setPageTitle } from './utils/setPageTitle'
import { name } from './constants/general'
import { paths } from './constants/paths'
import { Header } from './components/Header/Header'
import { Home } from './components/Home/Home'
import { About } from './components/About/About'
import { Contact } from './components/Contact/Contact'
import { Footer } from './components/Footer/Footer'
import { Games } from './components/Games/Games'
import { games } from './constants/games'

const LazyGameInfo = React.lazy(() => import('./components/GameInfo/GameInfo'))

function App () {
  const { texts } = useLanguage()
  setPageTitle(`${name}: ${texts.sections.home}`)
  window.addEventListener('resize', () => scrollToSection('home'))

  return (
    <div className='app'>
      <Suspense fallback={<Loading />}>
        <LanguageSelector />
        <Routes>
          <Route path='/' element={<Main />} />

          <Route
            path={paths.krypto}
            element={
              <LazyGameInfo
                identifier={games.krypto.identifier}
                description={texts.games.krypto.description}
              />
            }
          />

          <Route
            path={paths.kryptoPrivacy}
            element={<Privacy identifier={games.krypto.identifier} />}
          />

          <Route
            path={paths.theNorisProject}
            element={
              <LazyGameInfo
                identifier={games.theNorisProject.identifier}
                description={texts.games.theNorisProject.description}
              />
            }
          />
        </Routes>
      </Suspense>
    </div>
  )
}

function Main () {
  return (
    <main>
      <Header />
      <Home />
      <About />
      <Contact />
      <Games />
      <Footer />
    </main>
  )
}

export default App
