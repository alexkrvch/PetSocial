import {classNames} from "shared/lib/classNames/classNames";
import cls from "./Navbar.module.scss"
import React from "react";
import {AppLink} from "shared/ui/AppLink/AppLink";

interface NavbarProps {
    className?: string;
}

export const Navbar = ({className}: NavbarProps) => {
    return (
        <nav className={classNames(cls.navbar, {}, [className])}>
            <AppLink to={'/'} className={cls.firstLink}>
                Home
            </AppLink>
            <AppLink to={'/about'}>
                About
            </AppLink>
        </nav>
    );
};