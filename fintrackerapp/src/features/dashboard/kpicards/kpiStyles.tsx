import type { CSSProperties } from "react";

export const styles : Record<string, CSSProperties> = {
    spendingContainer : {
        width : "96%",
        height: "40%",
        border : "solid grey 2px",
        borderRadius : "10px",
    },

    dashboardTitle : {
        fontSize : "28px",
        fontWeight : "600"
    },

    // Doughnut Styles 
    doughtnutContainer : {
        width : "400px",
        height : "260px",
        display: "flex",
        alignItems : "left",
    } 

};