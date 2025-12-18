import Dictionary from '../interfaces/Dictionary'
import { name } from './general'

export const dictionaries: { [key: string]: Dictionary } = {
  en: {
    sections: {
      home: 'Home',
      games: 'Games',
      contact: 'Contact',
      about: 'About'
    },
    games: {
      krypto: {
        name: 'Krypto',
        description:
          'Krypto is a simple game where you combine your 4 cards, either by adding, subtracting, dividing, or multiplying them, to reach a specific result.'
      },
      theNorisProject: {
        name: 'The Noris Project',
        description:
          'Complete your given tasks, hide under your desk and watch your security cameras while trying to survive frightening humanoid creatures!'
      }
    },
    credits: 'Page by Ezequias Torczuk',
    name: 'Name',
    email: 'Email',
    info: 'Your text goes here...',
    privacy: 'Privacy Policy',
    aboutMe: 'About Me',
    aboutInfo1: `My name is Elías Torczuk, but my developer name is ${name}.`,
    aboutInfo2:
      'I develop video games as a hobby since 2016 (12 years old). I use Unity as the game engine.',
  },

  es: {
    sections: {
      home: 'Inicio',
      games: 'Juegos',
      contact: 'Contacto',
      about: 'Sobre mí'
    },
    games: {
      krypto: {
        name: 'Krypto',
        description:
          'Krypto es un juego sencillo en el que combinas tus 4 cartas, ya sea sumándolas, restándolas, dividiéndolas o multiplicándolas, para alcanzar un resultado específico.'
      },
      theNorisProject: {
        name: 'The Noris Project',
        description:
          'Completa las tareas encomendadas, escóndete bajo tu escritorio y vigila las cámaras de seguridad mientras intentas sobrevivir a aterradoras criaturas humanoides.'
      }
    },
    credits: 'Página por Ezequias Torczuk',
    name: 'Nombre',
    email: 'Email',
    info: 'Tu texto va aquí...',
    privacy: 'Política de privacidad',
    aboutMe: 'Sobre mí',
    aboutInfo1: `Me llamo Elías Torczuk, pero mi nombre de desarrollador es ${name}.`,
    aboutInfo2:
      'Desarrollo videojuegos como hobby desde 2016 (12 años). Utilizo Unity como motor de desarrollo.',

  }
}
