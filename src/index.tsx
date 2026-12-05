import {someFn} from "./test";
import {createRoot} from 'react-dom/client';
import App from "./App";

console.log(someFn(5))

const root = createRoot(document.getElementById('root')!)
root.render(<App />)