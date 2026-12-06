import './styles/index.scss'
import {NavLink, Route, Routes} from "react-router-dom";
import {MainPageLazy} from "./pages/MainPage/MainPage.lazy";
import {AboutPageLazy} from "./pages/AboutPage/AboutPage.lazy";
import {Suspense} from "react";
import {useTheme} from "./theme/useTheme";
import {classNames} from "./helpers/classNames/classNames";


const App = () => {
    const {theme, toggleTheme} = useTheme()

    return (
        <div className={classNames('app', {}, [theme])}>
            <button onClick={toggleTheme}>Change Theme</button>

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