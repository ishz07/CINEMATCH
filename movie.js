const params = new URLSearchParams(window.location.search);
const movieId = params.get('id');
const canvas = document.getElementById('movie-details');
const pagetitle = document.getElementById('title');
const pageyear = document.getElementById('year');
const pagedetails = document.getElementById('details');

const castcontainer = document.getElementById('top-cast');



function discoverClick(){
    window.location.href = `http://localhost:8000`;
}



console.log(movieId);

let bgurl;

const handleClick = (Id) => {
    console.log("HANDLE CLICC EXECUTED");
    window.location.href = `http://localhost:5173/actor/${Id}`;
}



async function newpage(){
const movieurl = `https://api.themoviedb.org/3/movie/${movieId}?api_key=c1adf5ce15f1e53f671e73d0a755f299&append_to_response=credits`;
const response = await fetch(movieurl);
const data = await response.json();

const bgpath = data.backdrop_path;
const title =  data.title;
const year = data.release_date;
const overview = data.overview;

bgurl = `https://image.tmdb.org/t/p/original${bgpath}`;
canvas.style.backgroundImage = `url("${bgurl}")`;
canvas.style.backgroundSize = "cover";

pagetitle.textContent = `${title}`;
pageyear.textContent = `${year}`;
pagedetails.textContent = `${overview}`;

const cast = data.credits.cast;

    for(let i=0;i<cast.length;i++){
        const pcast = cast[i];
        console.log(pcast.name, pcast.profile_path);
        if(!pcast.profile_path) continue;

        const castbox = document.createElement('div');
        castbox.classList.add('cast-style');
        const pic = document.createElement('img');
        pic.classList.add('pic-style');

        const profileurl  = pcast.profile_path;
        pic.src = `https://image.tmdb.org/t/p/w500${profileurl}`;
        //if(pic.src === null) continue;

        castbox.appendChild(pic);

        const name = document.createElement('p');
        castbox.appendChild(name);

        name.textContent = `${pcast.name}`;

        castcontainer.appendChild(castbox);
        castbox.onclick = () => handleClick(pcast.id);
        

    }

console.log(data);
}

newpage();

const discoverbtn = document.getElementById('discover');
console.log("Discover element:", discoverbtn);

discoverbtn.onclick = discoverClick;