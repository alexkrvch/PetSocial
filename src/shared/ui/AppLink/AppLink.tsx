import {classNames} from "shared/lib/classNames/classNames";
import cls from "./AppLink.module.scss"
import {ReactNode} from "react";
import {LinkProps, NavLink} from "react-router-dom";

export enum AppLinkTheme {
    PRIMARY = 'primary',
    SECONDARY = 'secondary',
    BORDER = 'border'
}

interface AppLinkProps extends LinkProps{
    className?: string;
    children: ReactNode;
    theme?: AppLinkTheme;
}

export const AppLink = (props: AppLinkProps) => {
    const {
        to,
        className,
        children,
        theme = AppLinkTheme.PRIMARY,
        ...otherProps
    } = props;

    return (
        <NavLink
            to={to}
            className={({isActive}) =>
                classNames(cls.appLink, {[cls.active]:isActive}, [className, cls[theme]])}
            {...otherProps}
        >
            {children}
        </NavLink>
    );
};