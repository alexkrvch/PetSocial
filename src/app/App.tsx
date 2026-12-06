import './styles/index.scss'
import {NavLink, Route, Routes} from "react-router-dom";
import {Suspense} from "react";
import {useTheme} from "app/providers/ThemeProvider";
import {classNames} from "shared/lib/classNames/classNames";
import {MainPage} from "pages/MainPage";
import {AboutPage} from "pages/AboutPage";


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
                    <Route index element={<MainPage />} />
                    <Route path="about" element={<AboutPage />} />
                </Routes>
            </Suspense>

        </div>
    )
}

export default App