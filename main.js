const ul = document.getElementById("ul");

fetch("https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region,cca3"
).then((res) => {
    return res.json()
}).then((data) => {
    data.forEach((value) => {
        ul.innerHTML += `
<li>
<div>
<img src=${value.flags.png}  >
</div>
<div>
<span ${value.name.common}>
<p ${value.population}>popoulation</p>
<p ${value.ragen}>ragen</p>
<p ${value.capital[0]}>capital</p>
</span>
</div>
</li>
`

    })
})




