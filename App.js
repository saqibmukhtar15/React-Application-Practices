// *** React Application Practices ***

// 21-06-2026 Class Topics
// 1. Rendering Lists
// Display multiple items using the map() method.

const fruits = ["Apple", "Banana"];

{
    fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
    ))
}

//====================================================================

// 2. Props Destructuring
// Extract props directly in the function parameters.

function Student({ name }) {
    return <h1>{name}</h1>;
}

//====================================================================

// 3. What is State?
// State stores data that can change in a component.

const [count, setCount] = useState(0);

//====================================================================

// 4. How to handle Events in React? --> onclick , onsubmit
// Events allow users to interact with the application.

//     (onClick):
<button onClick={() => alert("Clicked")}>Click</button>

//      (onSubmit):
<form onSubmit={handleSubmit}></form>

//====================================================================

// 5. UseState in Depth
// A React Hook used to create and update state.

const [name, setName] = useState("");

//====================================================================

// 6. State vs Props

// •	State: Data managed inside a component.
// •	Props: Data passed from a parent component.

<Child name="Ali" />
function Child({ name }) {
    return <h1>{name}</h1>;
}

//====================================================================

// 7. State Management
// Managing and updating a component's state.

setCount(count + 1);

//====================================================================

// 8. Counter Application
// A simple app that increases or decreases a number using state.

<button onClick={() => setCount(count + 1)}> +</button >

//====================================================================

// 9. Deploy Frontend on Vercel
// Publish a React app online using Vercel.
// Push your project to GitHub and deploy it on Vercel.

//====================================================================

// 27-06-2026
// 10. How React is Rendered
// React renders components and updates only the changed parts of the page.

root.render(<App />);

//====================================================================

// 11. What is Strict Mode?
// A development tool that helps detect potential problems in React apps.
  
<StrictMode>
    <App />
</StrictMode>

//====================================================================

// 12. Components and Reusability
// Components are reusable pieces of UI.
   
<Button />
<Button />

//====================================================================

// 13. Conditional Rendering
// Display different UI based on a condition.

{ isLogin ? <h1>Welcome</h1> : <h1>Please Login</h1> }

//====================================================================

// 14. React Fragments
// Group multiple elements without adding an extra HTML element.
   
<>
    <h1>Hello</h1>
    <p>React</p>
</>

//====================================================================

// 15. Splitting Components
// Divide a large component into smaller, reusable components.
    
<App />
<Header />
<Footer />

//====================================================================

// 16. How Rendering Works in Detail
// React updates only the parts of the UI that change instead of reloading the entire page.

// Changing a counter updates only the counter text.

//====================================================================

//17. Key Props
//A unique key helps React identify list items efficiently.

{
    users.map(user => (
        <li key={user.id}>{user.name}</li>
    ))
}

//====================================================================

//18. Props Passing Parent to Child
//Pass data from a parent component to a child using props.

Parent:
<Child name="Sara" />

Child:
function Child({ name }) {
    return <h2>{name}</h2>;
}

