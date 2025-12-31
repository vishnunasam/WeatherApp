// function showWeather(){
//     let Input = document.getElementById("city")
//     show(Input.value)
    
// }
// async function show(city){
//     const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
// const options = {
// 	method: 'GET',
// 	headers: {
// 		'x-rapidapi-key': '90ffbdef82msh03d161b3c71dd53p1ff942jsnea746550b681',
// 		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
// 	}
// };

// try {
// 	const response = await fetch(url, options);
// 	const result = await response.json();
// 	getdata(result.main.temp);
// } catch (error) {
// 	console.log(error.message);
// }
// }
// function getdata(data1){
//     let data = document.getElementById("data")[0]
//     data.innerHTML=`<h2>Tempe
function showWeather() {
    let input = document.getElementById("city");
    show(input.value);
}

async function show(city) {
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN&units=metric`;
    
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '90ffbdef82msh03d161b3c71dd53p1ff942jsnea746550b681',
            'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        const result = await response.json();

        if (result.main && result.main.temp) {
            getdata(result.main.temp);
        } else {
            getdata("City not found");
        }

    } catch (error) {
        console.log(error.message);
    }
}

function getdata(temp) {
    let data = document.getElementsByClassName("data")[0];
    data.innerHTML = `<h2>Temperature is ${temp} °C</h2>`;
}
