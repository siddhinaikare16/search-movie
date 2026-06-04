
const search = document.querySelector('#search')
const message = document.querySelector('#message')
const data = document.querySelector("#data")
const image = document.querySelector('#image')
const title = document.querySelector('#title')
const year = document.querySelector('#year')
const rating = document.querySelector('#rating')
const plot = document.querySelector('#plot')


search.addEventListener('click',(e)=>{
    const input = document.querySelector('#input').value.trim()
    if (input === "") {
    alert('empty OR only spaces should be invalid')
    }
    else{
        title.textContent = "Loading.."
        image.src = ""
        year.textContent = ""
        rating.textContent= ""
        plot.textContent = ""
    fetch(`https://www.omdbapi.com/?t=${input}&apikey=84706b0f`)
    .then((response)=>{
        return response.json()
    })
    .then((data)=>{

        if (data.Response === "True") {
        message.textContent = ""
        document.querySelector('.data').style.display = "flex"
        console.log(data.Poster);
        console.log(data.Title);
        console.log(data.Year);
        console.log(data.imdbRating);
        console.log(data.Plot);      

        image.src = data.Poster
        title.textContent = `Title : ${data.Title}`
        year.textContent = `Year : ${data.Year}`
        rating.textContent= `Rating : ${data.imdbRating}`
        plot.textContent = `Plot : ${data.Plot}`
        }

        else{
            message.textContent = "ERROR"
            document.querySelector('.data').style.display = "none"
        }
    })
    .catch((error)=>{
        message.textContent="Failed to load ! Try Again"
        
    })
    }

})

