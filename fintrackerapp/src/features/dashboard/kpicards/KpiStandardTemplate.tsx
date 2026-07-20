import { useState } from "react";

interface KpiCardProps {
    title   : string; 
    value   : string | number; 
    change? : string; 
}

export default function KpiCard({ title, value, change } : KpiCardProps) {
    const [isHovered, setIsHovered] = useState(false)

    const card = {
        backgroundColor : isHovered ? "#0A0F26" : "#121A33",
        color           : "white",
        padding         : "16px", 
        borderRadius    : "8px",
        border          : "solid 2px grey",
        width           : "160px",
        height          : "60px",
        boxShadow       : "0 2px 6px rgba(0, 0, 0.2)",
        display         : "flex",
        flexDirection   : "column",
        gap             : "8px",
        alignItems      : "center"
    }

    return (
        <div 
            style={card}
            onMouseEnter ={() => setIsHovered(true)}
            onMouseLeave ={() => setIsHovered(false)}
        >
            <div style={styles.title}>{title}</div>
            <div style={styles.value}>{value}</div>
            { change && <div>{change}</div> } 
        </div>
    ) 
}

const styles = {

    title : {
        fontSize    : "14px",
        fontWeight  : "500",
        color       : "#ccccc"
    },

    value : {
        fontSize : "24px",
        fontWeight : "bold"
    }
} 