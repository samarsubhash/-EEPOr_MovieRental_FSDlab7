const fetchMovies = async () => {
  const genre = document.getElementById('genreFilter').value;
  const price = document.getElementById('priceFilter').value;

  let url = 'http://localhost:3000/api/movies';
  const params = [];

  if (genre) params.push(`genre=${encodeURIComponent(genre)}`);
  if (price) params.push(`price=${price}`);

  if (params.length > 0) {
    url += '?' + params.join('&');
  }

  const res = await fetch(url);
  const movies = await res.json();

  const list = document.getElementById('movieList');
  list.innerHTML = '';

  if (movies.length === 0) {
    list.innerHTML = '<p class="text-gray-400 col-span-3 text-center">No movies found.</p>';
    return;
  }

  movies.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col';

    card.innerHTML = `
      <div class="flex-grow p-4">
        <h2 class="text-xl font-bold text-red-500 mb-2">${movie.title}</h2>
        <p class="text-gray-300 mb-1"><strong>Genre:</strong> ${movie.genre}</p>
        <p class="text-gray-300 mb-4"><strong>Price:</strong> $${movie.price}</p>
        <button class="bg-red-600 hover:bg-red-700 w-full py-2 rounded text-white font-semibold">
          Rent Now 🎟️
        </button>
      </div>
    `;

    list.appendChild(card);
  });
};

window.onload = fetchMovies;
