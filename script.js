let searchBtn = document.getElementById("searchBtn")

let searchInput = document.getElementById("searchInput")

let movieContainer = document.getElementById("movieContainer")

let apiKey = "6d081bee"

searchBtn.addEventListener("click", async () => {

    let movieName = searchInput.value

    let url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${movieName}`

    let response = await fetch(url)

    let data = await response.json()

    movieContainer.innerHTML = ""

    if(data.Search){

        data.Search.forEach((movie) => {

            movieContainer.innerHTML += `

                <div class="movie-card">

                    <img src="${movie.Poster}">

                    <div class="movie-info">

                        <h3>${movie.Title}</h3>

                        <p>📅 ${movie.Year}</p>

                        <p>🎬 ${movie.Type}</p>

                    </div>

                </div>

            `

        })

    }
    else{

        movieContainer.innerHTML = "<h1>No Movies Found</h1>"

    }

})