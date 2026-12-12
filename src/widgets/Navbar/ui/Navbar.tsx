import {classNames} from "shared/lib/classNames/classNames";
import cls from "./Navbar.module.scss"
import React from "react";
import {AppLink} from "shared/ui/AppLink/AppLink";
import {ThemeSwitcher} from "shared/ui/ThemeSwitcher";

interface NavbarProps {
    className?: string;
}

export const Navbar = ({className}: NavbarProps) => {
    return (
        <div className={classNames(cls.navbar, {}, [className])}>
            <nav>
                <AppLink to={'/'} className={cls.firstLink}>
                    Home
                </AppLink>
                <AppLink to={'/about'}>
                    About
                </AppLink>
            </nav>
            <ThemeSwitcher className={cls.themeSwitcher} />
        </div>

    );
};