import {someFn} from "./test";
import {createRoot} from 'react-dom/client';
import {Counter} from "./components/Counter";

console.log(someFn(5))

const root = createRoot(document.getElementById('root')!)
root.render(<div>Test
<Counter />
</div>)