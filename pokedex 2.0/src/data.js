const url = (id) => `https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/${id}.png`

const pokemon = [
    {
        id: 1,
        name: 'Bulbasaur',
        type: 'Grass',
        src: url('001'),
        description: 'For some time after its birth, it uses the nutrients that are packed into the seed on its back in order to grow.'
    },
    {
        id: 2,
        name: 'Squirtle',
        type: 'Water',
        src: url('007'),
        description: 'After birth, its back swells and hardens into a shell. It sprays a potent foam from its mouth.'
    },
    {   id: 3,
        name: 'Pikachu',
        type: 'Electric',
        src: url('025'),
        description: 'When it is angered, it immediately discharges the energy stored in the pouches in its cheeks.'
    },
    {
        id: 4,
        name: 'Charmander',
        type: 'Fire',
        src: url('004'),
        description: 'The flame on its tail shows the strength of its life-force. If Charmander is weak, the flame also burns weakly.'
    },
    {
        id: 5,
        name: 'Gengar',
        type: 'Ghost',
        src: url('094'),
        description: "To steal the life of its target, it slips into the prey's shadow and silently waits for an opportunity."
    },
    {
        id: 6,
        name: 'Mew',
        type: 'Psychic',
        src: url('151'),
        description: "When viewed through a microscope, this Pokémon's short, fine, delicate hair can be seen."
    },
    {
        id: 7,
        name: 'Caterpie',
        type: 'Bug',
        src: url('010'),
        description: 'For protection, it releases a horrible stench from the antenna on its head to drive away enemies.'
    },
    {
        id: 8,
        name: 'Ekans',
        type: 'Poison',
        src: url('023'),
        description: 'It can freely detach its jaw to swallow large prey whole. It can become too heavy to move, however.'
    },
    {
        id: 9,
        name: 'Jigglypuff',
        type: 'Fairy',
        src: url('039'),
        description: 'When its huge eyes waver, it sings a mysteriously soothing melody that lulls its enemies to sleep.'
    },
    {
        id: 10,
        name: 'Machop',
        type: 'Fighting',
        src: url('066'),
        description: "Its whole body is composed of muscles. Even though it's the size of a human child, it can hurl 100 grown-ups."
    },
    {
        id: 11,
        name: 'Diglett',
        type: 'Ground',
        src: url('050'),
        description: 'It lives about one yard underground, where it feeds on plant roots. It sometimes appears aboveground.'
    },
    {
        id: 12,
        name: 'Meowth',
        type: 'Normal',
        src: url('052'),
        description: 'All it does is sleep during the daytime. At night, it patrols its territory with its eyes aglow.'
    }
    
]

while (pokemon.length > 6) {
    let index = Math.floor(Math.random() * pokemon.length)
    pokemon.splice(index, 1)
}

export default pokemon