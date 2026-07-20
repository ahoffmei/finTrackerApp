import { useState, useMemo } from "react";
import { Line } from "react-chartjs-2"
import { styles } from "./kpiStyles"
import type { GenericDataReturn } from "./utils/fetchMonthlyRollup";

type OverallSpendingLineChartProps = { rollup : GenericDataReturn }

const OverallSpendingLineChart = (props : OverallSpendingLineChartProps) => {
    // For Spending Graph 
    const [graphTitle, setGraphTitle] = useState<string>("Overall Spending"); // TODO : use 

    const data = useMemo(() => ({
        labels : props.rollup.data_strings,
        datasets  : [
            {
                label                   : "Spending",
                data                    : props.rollup.payment_rollups,
                borderColor             : "#4CAF50",
                backgroundColor         : "rgba(76, 175, 80, 0.2)",
                pointBackgroundColor    : "#4CAF50",
                tension                 : 0.3 
            }
        ]
    }), [props])
    
    const options = useMemo(() => ({
        responsive : true,
        maintainAspectRatio : false, 
        plugins : {
            legend : { 
                display : true,
                color   : "#ffffff"
            }
        }, 
        scales : {
            y : { 
                title : { display: true, text : "Amount Spent ($)"},
                ticks : { color : "#ffffff" },
                grid  : { color : "rgba(255,255,255,0.2)"}
            },
            
            x : { 
                title : { display: true, text : "Month"},
                ticks : { color : "#ffffff" },
                grid  : { color : "rgba(255,255,255,0.2)"}
            }

        }
    }), [])
    
    return (
        <div style={styles.spendingContainer}>
            <Line key="monthly-spending-singleton" data={data} options={options} />; 
        </div>
    )
} 

export default OverallSpendingLineChart