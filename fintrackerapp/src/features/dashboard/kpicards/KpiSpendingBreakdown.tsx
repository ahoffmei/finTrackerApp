import { Doughnut } from "react-chartjs-2";
import { styles } from "./kpiStyles";
import { useMemo } from "react";

export default function DoughnutSpendingReport() {
    const dataPoints = [45, 25, 20, 10]
    const labels = ["Completed", "In Progress", "Pending", "Blocked"] 
    const palette = [ // For now just use a giant bank of colors lol
        "#4CAF50", "#AB47BC", "#EC407A", "#1A223D", 
        "#242C47", "#2E3652", "#394B70", "#5C6BC0", 
        "#81C784", "#66BB6A", "#7E57C2", "#EF5350", 
        "#FFA726", "#FFCA28", "#26C6DA", "#29B6F6", 
        "#8D6E63", "#A1887F", "#90A4AE", "#B0BEC5"
    ];
    const backgroundColors = dataPoints.map(
        (_, i) => palette[i % palette.length]
    );


    const data = useMemo( () => ({
        labels: labels, 
        datasets: [ 
            { 
                data: dataPoints, 
                borderColor: "transparent", 
                hoverOffset: 8, 
                backgroundColor : backgroundColors
            }, 
        ], 
    }), [dataPoints, labels, backgroundColors]); 
        
    const options = useMemo( () => ({ 
        cutout: "60%", 
        animation : false, 
        maintainAspectRatio : false, 
        plugins: { 
            legend: { 
                labels: { 
                    color: "#ffffff", 
                    padding: 16,
                }, 
            }, 
        }, 
    }), [])

    return (
        <div style={styles.doughnutContainer}>
            <Doughnut key="spending-dougnut-singleton" data={data} options={options} />
        </div>
    ) 
}