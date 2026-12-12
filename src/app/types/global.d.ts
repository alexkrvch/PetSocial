declare module '*.module.scss' {
    const cls: {[key: string]:string}
    export default cls
}

declare module '*.svg' {
    import React from "react";
    const SVG: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
    export default SVG;
}

declare module '*.png';
declare module '*.jpg';
declare module '*.jpeg';

declare const __IS_DEV__: boolean;