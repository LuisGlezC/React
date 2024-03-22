import React from 'react'
import './App.css'
import { TwitterFollowCard } from './TwitterFollowCard'

export function App() {
    return (
        <section className='App'>
            <TwitterFollowCard 
                initialIsFollowing={true}
                userName="Luis234" 
                name="Luis Gonzalez"
            />
            
            <TwitterFollowCard 
                initialIsFollowing={false} 
                userName="ae234" 
                name="Osmar Teo"
            />
            
            <TwitterFollowCard 
                initialIsFollowing 
                userName="kataf" 
                name="Katy Lala"
            />
        </section>
    )
}