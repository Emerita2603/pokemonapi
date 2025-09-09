import React from 'react'
import {useState} from 'react'

export default function PoekemonCard({pokemonData}) {

    const [isShiny, setIsShiny] = useState(false)
    if(!pokemonData) {
        return <h1>Cargando pokemon...</h1>
    }
    return (
        <div className='bg-write rounded-lg p-4 shadow-lg flex flex-col items-center'>
            <img src={isShiny ? pokemonData.sprites.front_shiny : pokemonData.sprites.front_default}
                alt="pokemonimage"
                className='ww-full h-48 object-cover' />
            <div>
                <h2 className='text-xl fond-semobold capitalize'>
                    {pokemonData.name}
                </h2>
                <p>ID: {pokemonData.id}</p>
                <div>
                    <button className='bg-blue-800 rounded-lg p-2 text-white'
                    onClick={() => setIsShiny(!isShiny)}>
                        button
                    </button>
                </div>
            </div>
        </div>
    )
}