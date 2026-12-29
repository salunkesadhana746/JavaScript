let casesData = [];//pehle khali rakha hai search ke liye 
//fetch covid - 19 data
const fetchdata = () => {
    fetch("https://api.rootnet.in/covid19-in/stats/latest")
        .then((res) => res.json())
        .then((result) => {
            console.log(result);
            //is me data store kar rahe hai 
            casesData = result.data.regional;

            //datatable function me data dal rahe hai
            dataTable(result.data.regional);
        });
};

const dataTable = (data) => {
    //table body html mese laye
    let table = document.getElementById("tbody");

    //data khali karne ke liye 
    table.innerHTML = "";

    //count ke liye bana ya hai
    let no = 1;

    data.forEach((element) => {
       // is me value assign ki hai variable me
        let stateName = element.loc;
        let indianCases = element.confirmedCasesIndian;
        let foreignCases = element.confirmedCasesForeign;
        let recoveredCases = element.discharged;
        let deaths = element.deaths;
        let totalCases = element.totalConfirmed;

        //is me value set ki hai table body me 
        table.innerHTML += `
            <tr>
            <td>${no}</td>
            <td>${stateName}</td>
            <td>${indianCases}</td>
            <td>${foreignCases}</td>
            <td>${recoveredCases}</td>
            <td>${deaths}</td>
            <td>${totalCases}</td>
            </tr>
        `;

        no++;
    });
};

//search function

function searchData() {
    let search = document.getElementById("search").value.toLowerCase().trim();

    //is me function chala kar data ko filter kiya hai jise hume data mil sake
    let stastData = casesData.filter((e) => {
        return e.loc.toLowerCase().includes(search);
    })

    //datatable ko call liya hai jo state search kiya hai use dikhane ke liye 
    dataTable(stastData);

}             


//click par search karne ke liye 
document.getElementById("search").addEventListener("input", searchData);

fetchdata();

