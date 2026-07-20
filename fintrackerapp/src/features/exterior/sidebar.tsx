import { styles } from "./sidebarStyles"

const MONTH_ITEMS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "July", "Aug", "Sep", "Oct", "Nov", "Dec"] 
const MONTH_IDXS  = ["01",   "02",  "03",   "04", "05",  "06",   "07",  "08",  "09",  "10",  "11",  "12"]

export type DaterangeType = {
  enabled   : boolean, 
  isYear    : boolean, 
  startDate : string, 
  endDate   : string 
}

interface SidebarItemProps {
    dateName : string;
    year     : string; 
    isYear   : boolean;
}

interface TimelineItem {
    value  : string;
    isYear : boolean;
    year   : string; 
}

function getMonthYearTimeline(count : number) : TimelineItem [] {
    const result : TimelineItem [] = [] 
    const now   = new Date()
    let   year  = now.getFullYear()
    let   month = now.getMonth() - 1 
    console.log(month)
    result.push({value : year.toString(), year : year.toString(), isYear : true})

    for (let i = 0; i < count; i++) {
        result.push({value : MONTH_ITEMS[month], year : year.toString(), isYear : false})
        month--;

        if (month < 0 && i != count - 1 ) {
            year--; month = 11; // go back to previous year 
            result.push({value : year.toString(), year : year.toString(), isYear : true})
        }
    } 

    return result 
} 

type SidebarProps = { setSelection : (selection : DaterangeType) => void };

export default function Sidebar(props : SidebarProps) {

    const sidebarItems = getMonthYearTimeline(14) // Arbitrary -- TODO maybe select # based on screen size in future

    function handleSidebarClick( label : string, year : string, isYear : boolean ) {
        console.log("TODO Clicked : ", label);
        if (isYear) {
            props.setSelection({
                enabled   : true, 
                isYear    : isYear, 
                startDate : `${year}-01-01`, 
                endDate   : `${year}-12-31`
            }); 
        } else {
            props.setSelection({
                enabled   : true, 
                isYear    : isYear, 
                startDate : `${year}-${MONTH_IDXS[MONTH_ITEMS.indexOf(label)]}-01`, 
                endDate   : `${year}-${MONTH_IDXS[MONTH_ITEMS.indexOf(label)]}-31`
            })
        }
    } 

    function SidebarItem( {dateName, year, isYear} : SidebarItemProps) {
        return (
            isYear ? (<div style={styles.sidebarItem} onClick={() => handleSidebarClick(dateName, year, isYear)}>
                {dateName}            
            </div>) : 
            (<button style={styles.sidebarItem} onClick={() => handleSidebarClick(dateName, year, isYear)}>
                {dateName}            
            </button>)
        )
    } 

    return (
        <>
            <div style={styles.sidebarContainer}>
                {
                    sidebarItems.map((item, index) => (
                        <SidebarItem 
                            dateName = {item.value} 
                            isYear = {item.isYear} 
                            year = {item.year}
                            key = {index}
                        />
                    ))
                } 
            </div>
        </>
    )
} 
