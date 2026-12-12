import React from 'react';
import {useTranslation} from "react-i18next";

const MainPage = () => {
    const {t} = useTranslation('main')

    return (
        <div>
            <h1>{t('Main page')}</h1>
            <p>{t('Our history')}</p>
        </div>
    );
};

export default MainPage;