import {
    Chart as ChartJS,
    LineElement, 
    PointElement, 
    ArcElement, 
    LinearScale, 
    Tooltip, 
    Legend,
    CategoryScale
} from "chart.js"

ChartJS.register(
    LineElement, 
    PointElement,
    LinearScale, 
    ArcElement,
    CategoryScale, 
    Tooltip,
    Legend
)