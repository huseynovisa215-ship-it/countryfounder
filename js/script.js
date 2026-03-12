const row = document.querySelector(".row");
const firstBtn = document.querySelector("#firstBtn");
const secondBtn = document.querySelector("#secondBtn");
const thirdBtn = document.querySelector("#thirdBtn");
const fourthBtn = document.querySelector("#fourthBtn");
const fifthBtn = document.querySelector("#fifthBtn");

let fetchData = (url, start, end) => {
    fetch(url)
        .then(res => res.json())
        .then(data => {

            let countryData = "";


            data.slice(start, end).map(item => {

                const latlng1 = item.latlng[0];
                const latlng2 = item.latlng[1];



                countryData += `   <div class="col-12 col-md-4">
                        <div class="card" ">
                            <img src="${item.flags.png}" class="card-img-top" alt="...">
                            <div class="card-body">
                                <h5 class="card-title">${item.translations.rus.official}</h5>
                                  <h6 class="card-text3">Cтолица : ${item.capital[0]}</h6>
                                <h6 class="card-text">Часовой пояс : ${item.timezones[0]}</h6>
                                <h6 class="card-text2">Население : ${item.population}</h6>
                                <iframe width="100%" height="150" style="border:0; border-radius:8px;" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${latlng1},${latlng2}&z=4&output=embed">
                    </iframe>


                                
                            </div>
                        </div>
                    </div>`
            })
            row.innerHTML = countryData;
        })
        .catch(err => console.log(err))
}
const url = "https://restcountries.com/v3.1/region/europe"

fetchData(url, 0, 10);
firstBtn.onclick = () => fetchData(url, 0, 10);
secondBtn.onclick = () => fetchData(url, 10, 20);
thirdBtn.onclick = () => fetchData(url, 20, 30);
fourthBtn.onclick = () => fetchData(url, 30, 40);
fifthBtn.onclick = () => fetchData(url, 40, 53);




