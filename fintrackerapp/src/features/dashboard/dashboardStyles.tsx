import type { CSSProperties } from "react";

export const styles : Record<string, CSSProperties> = {
    dashboardContainer : {
        width         : "100%",
        height        : "100%",
        padding       : "24px",
        display       : "flex",
        flexDirection : "column",
        gap           : "24px"
    },

    dashboardTitle : {
        fontSize    : "28px",
        fontWeight  : "600",
        color       : "white"
    },

    kpiDividerContainer : {
        display       : "flex",
        flexDirection : "row",
        gap           : "20px",
        border        : "solid 2px red",
        height        : "400px"
    },

    kpiContainer : {
        border        : "solid 2px white",
        display       : "flex",
        flexDirection : "row",
        gap           : "40px",
        width         : "80%", 
    },


};