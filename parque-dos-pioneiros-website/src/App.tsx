// @ts-ignore
import React from 'react';
import Navbar from './components/navbar'
import Slide from './sections/slide'
import Noticias from './sections/noticias'
import Agenda from './sections/agenda'
function App() {
  return (
    <>
      <Navbar />
      <Slide />
      <Noticias />
      <Agenda />
      <div><p>test</p></div>
    </>
  )
}

export default App
