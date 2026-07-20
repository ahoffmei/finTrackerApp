type FetchDataPoint    = {amount_paid : number, payment_date: string};
type FetchResponse     = {body : FetchDataPoint[], status : number}; 

export type GenericDataReturn = {
    status  : boolean, 
    message : string, 
    data_strings  : string[], 
    payment_rollups : number[]
}
/*
Performs API call for month long daterange
startDate : Format of YYYY-MM-DD
endDate   : Format of YYYY-MM-DD
shortMonthNames : boolean, returns Jan/Feb/etc... instead of full month names 
*/
export async function fetchMonthlyDataByDaterange(startdate : string, enddate : string, shortMonthNames : boolean = false) {
    let monthlyReturn : GenericDataReturn = {
        status          : true,
        message         : "Status Good",
        data_strings   : [],
        payment_rollups : [] 
    };

    try {
        const response = await fetch("http://127.0.0.1:5000/bofaCreditCardInfo/getMonthlyRollup", {
            method  : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify({
                "startdate" : startdate,
                "enddate"   : enddate,
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result : FetchResponse = await response.json(); 
        
        if (shortMonthNames) {
            monthlyReturn.data_strings = result.body.map(item => {
                const [year, month, day] = item.payment_date.split("-").map(Number)
                const date = new Date(year, month-1, day)
                return date.toLocaleString("en-US", {month : "short"});
            }); 
        } else {
            monthlyReturn.data_strings = result.body.map(item => item.payment_date);
        }
        monthlyReturn.payment_rollups = result.body.map(item => item.amount_paid); 
        
    } catch (err : unknown) {
        monthlyReturn.status  = false;
        monthlyReturn.message = String(err);
    };

    return monthlyReturn;
}

export async function fetchMonthYearData(startdate : string, enddate : string) {
    let monthlyReturn : GenericDataReturn = {
        status          : true,
        message         : "Status Good",
        data_strings    : [],
        payment_rollups : [] 
    };

    try {
        const response = await fetch("http://127.0.0.1:5000/bofaCreditCardInfo/getDaterangeBofaCcData", {
            method  : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify({
                "startdate" : startdate,
                "enddate"   : enddate,
            })
        });


        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result : FetchResponse = await response.json(); 
        console.log(result.body)        
        if (result.body) {
            monthlyReturn.data_strings    = result.body.map(item => item.payment_date);
            monthlyReturn.payment_rollups = result.body.map(item => item.amount_paid); 
        }
        
    } catch (err : unknown) {
        monthlyReturn.status  = false;
        monthlyReturn.message = String(err);
    };

    return monthlyReturn;
}