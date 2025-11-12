1. Inside the Pokemon component, call the useState hook, destructure a state variable called "caught" and a setter function called "setCaught", and initialize the state to false

2. When the user clicks the "Catch" button, it should set the "caught" state variable to false

3. If the "caught" state variable is true, give the li element a class of "caught" and disable the "Catch" button


PROGRESS CHECK: When the user clicks the "Catch" button the component should fade out and the button should be unclickable (the CSS has already been applied)

NOTE: Notice how each Pokemon component has its own state and changes independent of the others 


4. Inside the App component, call the useState hook, destructure a state variable called "pokedex" and a setter function called "setPokedex", and initialize the state to an empty array

5. Pass the "setPokedex" setter function down as a prop of the same name to the Pokemon component 

6. Inside the Pokemon component, destructure the prop for the setter function and use it in the onClick event handler for the "Catch" button

7. When using the setter function, pass it an updater function which returns a new array with the contents of the old state plus an additional object with "name" and "src" properties for the Pokemon

8. Inside the App component, pass the "pokedex" state variable down as a prop of the same name to the Pokedex component

9. Inside the Pokedex component, destructure the prop for the state variable and use it in place of the empty array that is using the map method


PROGRESS CHECK: When the user clicks on the "Catch" button, the Pokemon will be added to their Pokedex. Click "Pokedex" to view your caught Pokemon

NOTE: Notice how we change the state of a parent component (App) from within a child component (Pokemon) and how that state change affects the output of that child's sibling component (Pokedex) 

EXTRA: 

1. Display the number of Pokemon in the pokedex 
3. Clicking a Pokedex entry should show an alert message with the Pokemon's name, type, and description
2. Add a button that clears the pokedex and resets the state of all Pokemon components so they can be caught again

Look into the documentation for some ideas:

    https://react.dev/learn/preserving-and-resetting-state