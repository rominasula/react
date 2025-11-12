export function color(c) {
    switch (c) {
        case 'Fire':
            return 'red';
        case 'Electric':
            return 'yellow';
        case 'Grass':
        case 'Bug':
            return 'green'
        case 'Water':
            return 'blue'
        case 'Ghost':
        case 'Poison':
            return 'purple'
        case 'Ground':
        case 'Fighting':
            return 'brown'
        case 'Psychic':
        case 'Fairy':
            return 'pink'
        default:
            return 'white'
    }
}