

const searchInput = document.getElementById('fourth');
const resultsContainer = document.getElementById('search-results');
const moviesContainer = document.createElement('div');
const actorsContainer = document.createElement('div');
moviesContainer.classList.add('display-results');
actorsContainer.classList.add('display-results');

resultsContainer.appendChild(moviesContainer);
resultsContainer.appendChild(actorsContainer);

let results = document.createElement('div');
resultsContainer.appendChild(results);



const img1 = document.getElementById('image1');
const img2 = document.getElementById('image2');
const img3 = document.getElementById('image3');
const title1 =  document.getElementById('title1');
const title2 =  document.getElementById('title2');
const title3 =  document.getElementById('title3');
const cards = document.getElementsByClassName('movie-card');

let trendurl = `https://api.themoviedb.org/3/trending/movie/week?api_key=c1adf5ce15f1e53f671e73d0a755f299`;

let Response;
let Data;

async function trend(){
    Response = await fetch(trendurl);
    Data = await Response.json();
    console.log(Data);

    img1.src = `https://image.tmdb.org/t/p/w500${Data.results[0].poster_path}`;
    img2.src = `https://image.tmdb.org/t/p/w500${Data.results[1].poster_path}`;
    img3.src = `https://image.tmdb.org/t/p/w500${Data.results[2].poster_path}`;

    title1.textContent = `${Data.results[0].title}`;
    title2.textContent = `${Data.results[1].title}`;
    title3.textContent = `${Data.results[2].title}`;
}


trend();

for(let i=0;i<cards.length;i++){
    cards[i].addEventListener('click', async function(){
        const movieId = Data.results[i].id;
        window.location.href = `movie.html?id=${movieId}`;
        
    });
}

/*const movies = [
    {
        title: "Interstellar",
        genre: "Sci-Fi",
        image: "./images/interstellar.jpg"
    },

    {
        title: "Inception",
        genre: "Thriller",
        image: "./images/inception.jpg"
    },

    {
        title: "Zodiac",
        genre: "Crime-Mystery",
        image: "./images/zodiac.jpg"
    }
];
*/

async function searchMovie() {
    const query = searchInput.value.trim();
    const tmdburl = `https://api.themoviedb.org/3/search/multi?api_key=c1adf5ce15f1e53f671e73d0a755f299&query=${encodeURIComponent(query)}`;
    const response  = await fetch(tmdburl);
    const data = await response.json();
    console.log(data.results);

    return data.results.filter(result => {
        if(result.media_type === "movie"){
            return result.poster_path;
        }

        if(result.media_type === "person"){
            return result.profile_path;
        }

        return false;
    })
    
}

searchInput.addEventListener('keydown', async function(event) {
    if (event.key === 'Enter') {
        //let results = document.createElement('div');

        actorsContainer.innerHTML = '';
        moviesContainer.innerHTML = '';
        results.innerHTML = '';

        const allresults = await searchMovie();

        results.textContent = 'Search Results';
        results.classList.add('result-header');
        
        const actortitle = document.createElement('h4');
        actortitle.textContent = "People";
        actorsContainer.appendChild(actortitle);
        actortitle.classList.add('take-entire-row')

        const movietitle = document.createElement('h4');
        movietitle.textContent = "Movies";
        moviesContainer.appendChild(movietitle);
        movietitle.classList.add('take-entire-row')
        
        const movieImage = document.createElement('img'); //it can be movie image or actor image , dont confuse with name

        for(let i=0;i<allresults.length;i++){

            const result = allresults[i];
        
            const Box = document.createElement('div');
            const movieImage = document.createElement('img'); //it can be movie image or actor image , dont confuse with name

            movieImage.classList.add('search-poster');

            if(result.media_type === "movie"){
            movieImage.src = `https://image.tmdb.org/t/p/w500${result.poster_path}`;
            }

            else if(result.media_type === "person"){
            movieImage.src = `https://image.tmdb.org/t/p/w500${result.profile_path}`;
            }

            Box.appendChild(movieImage);


            const outerBox = document.createElement('button');

            outerBox.appendChild(Box);
            //resultsContainer.appendChild(outerBox);

            outerBox.classList.add('search-card');

            //redirect search results click to movie.html logic goes here

            if(result.media_type === "movie"){
                moviesContainer.appendChild(outerBox);
            }

            else if(result.media_type === "person"){
                actorsContainer.appendChild(outerBox);
            }

            outerBox.addEventListener('click', function(){
                const Id = result.id;

                if(result.media_type === "movie"){
                    window.location.href = `movie.html?id=${Id}`;
                }
                
                else if(result.media_type === "person"){
               
                    window.location.href = `http://localhost:5173/actor/${Id}`;
                } //currently i am  not providing people details will be done soon
                });

            //thats the logic for redirect

            const infobox = document.createElement('div');
            
            if(result.media_type === "movie"){
            infobox.textContent = result.title;
            const releaseDate = document.createElement('p');
            releaseDate.textContent = result.release_date;

            infobox.appendChild(releaseDate);
            }

            else if(result.media_type === "person"){
                infobox.textContent = result.name;
            }

            outerBox.appendChild(infobox);

            
        }
}});

