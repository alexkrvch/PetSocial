import {classNames} from "shared/lib/classNames/classNames";
import cls from "./Navbar.module.scss"
import React from "react";
import {AppLink} from "shared/ui/AppLink/AppLink";
import {ThemeSwitcher} from "shared/ui/ThemeSwitcher";
import {LangSwitcher} from "shared/ui/LangSwitcher";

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
            <div className={cls.switchers}>
                <ThemeSwitcher className={cls.themeSwitcher} />
                <LangSwitcher className={cls.lang} />
            </div>
        </div>

    );
};