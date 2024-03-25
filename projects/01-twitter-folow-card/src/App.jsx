import './App.css'
import { TwitterFollowCard } from './TwitterFollowCard.jsx'

const users = [
  {
    userName: 'Luis5852',
    name: 'Luis Gonzalez',
    isFollowing: true
  },
  {
    userName: 'osav1',
    name: 'Osmar T.',
    isFollowing: false
  },
  {
    userName: 'k4saf852',
    name: 'Katy lala',
    isFollowing: true
  }
]

export function App () {
  return (
    <section className='App'>
      {
        users.map(({ userName, name, isFollowing }) => (
          <TwitterFollowCard
            key={userName}
            userName={userName}
            initialIsFollowing={isFollowing}
          >
            {name}
          </TwitterFollowCard>
        ))
      }
    </section>
  )
}
