import React, {Suspense} from 'react';
import {Route, Routes} from "react-router-dom";
import {MainPage} from "pages/MainPage";
import {AboutPage} from "pages/AboutPage";
import {routeConfig} from "shared/config/routeConfig/routeConfig";

const AppRouter = () => {
    return (
        <div className="page-wrapper">
            <Suspense fallback={'.....'}>
                <Routes>
                    {Object.values(routeConfig).map(({element, path, index}) => (
                        <Route
                            key={path}
                            element={element}
                            path={path}
                            index={index}
                        />
                    ))}
                </Routes>
            </Suspense>
        </div>
    );
};

export default AppRouter;