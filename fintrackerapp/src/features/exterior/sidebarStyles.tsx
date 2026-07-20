
import type { CSSProperties } from "react";

export const styles : Record<string, CSSProperties> = {
    sidebarContainer : {
        width           : "100px",
        height          : "100%",
        backgroundColor : "#0A0F26",
        display         : "flex",
        flexDirection   : "column",
        padding         : "16px",
        gap             : "12px"
    },

    sidebarItem : {
        padding         : "10px 14px",
        cursor          : "pointer", 
        backgroundColor : "#0A0F26",
        border          : "none",
        color           : "white"
    },
}