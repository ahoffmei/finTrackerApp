import { styles } from "./dashboardStyles";
import { Doughnut } from "react-chartjs-2";


export default function Dashboard() {


    return (
        <div style={styles.dashboardContainer}>
            <h1 style ={styles.dashboardTitle}> Dashboard </h1>

            {/* KpiCard  */}
            <div style={styles.kpiRow}>
                <KpiCard label='Total Monthly Spending' value="###"/>
            </div>
            <div style={styles.kpiRow}>
                <KpiCard label='Total Monthly Spending' value="###"/>
            </div>
            <div style={styles.kpiRow}>
                <KpiCard label='Total Monthly Spending' value="###"/>
            </div>

            {/* Main Grid */}
            <div>
                
            </div>

        </div>
    )
} 

interface KpiCardProps {
    label: string; 
    value: string | number; 
}

function KpiCard({label, value} : KpiCardProps) {
    return(
        <div style={styles.kpiCard}>
            <div style={styles.kpiLabel}>{label}</div>
            <div>{value}</div>
        </div>
    );
}
