import './index.scss'
import {NavLink, Route, Routes} from "react-router-dom";
import {MainPageLazy} from "./pages/MainPage/MainPage.lazy";
import {AboutPageLazy} from "./pages/AboutPage/AboutPage.lazy";
import {Suspense} from "react";

const App = () => {
    return (
        <div className='app'>
            <nav>
                <NavLink to={'/'} end>
                    Home
                </NavLink>
                <NavLink to={'about'}>
                    About
                </NavLink>
            </nav>

            <Suspense fallback={'.....'}>
                <Routes>
                    <Route index element={<MainPageLazy />} />
                    <Route path="about" element={<AboutPageLazy />} />
                </Routes>
            </Suspense>

        </div>
    )
}

export default App