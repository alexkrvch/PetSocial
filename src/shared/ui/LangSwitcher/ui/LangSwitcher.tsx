import {classNames} from "shared/lib/classNames/classNames";
import cls from "./LangSwitcher.module.scss"
import {useTranslation} from "react-i18next";
import {Button, ThemeButton} from "shared/ui/Button/Button";

const LANGUAGES: string[] = ['en', 'ru', 'de'];

interface LangSwitcherProps {
    className?: string;
}

export const LangSwitcher = ({className}: LangSwitcherProps) => {
    const {t, i18n} = useTranslation()

    const toggleLanguage = () => {
        const current = i18n.language;
        const nextIndex = (LANGUAGES.indexOf(current) + 1) % LANGUAGES.length;
        i18n.changeLanguage(LANGUAGES[nextIndex]);
    };

    return(
        <div>
            <Button
                theme={ThemeButton.CLEAR}
                className={classNames(cls.langSwitcher, {}, [className, cls[i18n.language]])}
                onClick={toggleLanguage}
            >
                <span></span>
            </Button>
        </div>
    )

};