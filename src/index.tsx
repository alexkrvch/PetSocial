import {someFn} from "./test";
import {createRoot} from 'react-dom/client';
import App from "./App";
import {BrowserRouter} from "react-router-dom";
import ThemeProvider from "./theme/ThemeProvider";

console.log(someFn(5))

const root = createRoot(document.getElementById('root')!)
root.render(
    <BrowserRouter>
        <ThemeProvider>
            <App />
        </ThemeProvider>
    </BrowserRouter>)