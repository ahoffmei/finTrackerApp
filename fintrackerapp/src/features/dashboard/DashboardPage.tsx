import { useState, useEffect } from "react";
import { styles } from "./dashboardStyles";
import OverallSpendingLineChart from "./kpicards/KpiSpending";
import KpiCard from "./kpicards/KpiStandardTemplate";
import DoughnutSpendingReport from "./kpicards/KpiSpendingBreakdown";
import { fetchMonthlyDataByDaterange, fetchMonthYearData } from "./kpicards/utils/fetchMonthlyRollup";
import type { GenericDataReturn } from "./kpicards/utils/fetchMonthlyRollup";
import type { DaterangeType } from "../exterior/sidebar";

type DashboardProps = { data : DaterangeType }

export default function Dashboard(props : DashboardProps) {

    const MONTH_ITEMS = [
        "Jan", "Feb", "Mar", "Apr", 
        "May", "Jun", "July", "Aug", 
        "Sep", "Oct", "Nov", "Dec"
    ] 

    let curYear : number      = new Date().getFullYear()
    const [title,  setTitle]  = useState<string>(String(curYear))  
    const [rollup, setRollup] = useState<GenericDataReturn>({
        status          : false,
        message         : "Uninitialized",
        data_strings    : [],
        payment_rollups : [],
    }) 

    // Get data for the current year (input for dashboard)
    useEffect(() => {
        const fetchData = async() => {
            const today          : Date = new Date();
            const format = (date : Date) => date.toISOString().split("T")[0]; 
            const currentDate    : string = format(today);
            const monthStartDate : string = format(new Date(today.getFullYear(), 0, 1));

            const monthlyRollup = await fetchMonthlyDataByDaterange(monthStartDate, currentDate, true);
            if (!monthlyRollup.status) {
                console.log(monthlyRollup.message);
            } else {
                setRollup(monthlyRollup); 
            }
        };

        fetchData();
    }, []);    
    
    useEffect(() => {
        const fetchData = async() => {            
            if (props.data.enabled){
                const monthlyRollup = 
                    props.data.isYear ? 
                        await fetchMonthlyDataByDaterange(props.data.startDate, props.data.endDate, true) : 
                        await fetchMonthYearData(props.data.startDate, props.data.endDate);
                
                if (!monthlyRollup.status) {
                    console.log(monthlyRollup.message);
                } else {
                    setRollup(monthlyRollup);
                }
            }
        }

        fetchData(); 
    }, [props])
    
    return (
        <div style={styles.dashboardContainer}>
            <h1 style={styles.dashboardTitle}> {title} Financial Report Overview </h1>
            <OverallSpendingLineChart key="monthly-spending-container" rollup={rollup}/>
            
            <div style={styles.kpiDividerContainer}>
                <div style = {styles.kpiContainer}>
                    <KpiCard title = {"Spending delta from previous month"} value = {"TEST $600"} /> 
                    <KpiCard title = {"Highest Expense"} value = {"TEST $600"} /> 
                    <KpiCard title = {"TODO"} value = {"TEST $600"} /> 
                    <KpiCard title = {"TEST TITLE"} value = {"TEST $600"} /> 
                    <KpiCard title = {"TEST TITLE"} value = {"TEST $600"} /> 
                    <KpiCard title = {"TEST TITLE"} value = {"TEST $600"} /> 
                </div>     

                <DoughnutSpendingReport key="permonth-doughnut-container"/>
            </div>
        </div>
    )
} 
