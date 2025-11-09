
// =====================================
// 1. Configuración Inicial y Datos
// =====================================
const WHATSAPP_NUMBER = "72318050"; // Número de WhatsApp para el QR
const INITIAL_ADMIN_PASS = "lectura123";
// Imágenes para el carrusel automático

const CAROUSEL_IMAGES = [
    'https://blog.blendee.com/wp-content/uploads/2021/09/libri-covid19.jpeg',
    'https://creandoutopias.org/wp-content/uploads/2020/04/a-8.jpg',
    'https://okdiario.com/img/2022/11/22/libros-4-635x358.jpg'
];
let books = [];
let adminPassword = localStorage.getItem('adminPass') || INITIAL_ADMIN_PASS;
let editingIndex = null; // Para saber qué libro se está editando
// ====================================================================
// ARRAY DE LIBROS PREDEFINIDOS ACTUALIZADO CON TUS NUEVOS DATOS
// ====================================================================
const initialBooks = [
  { title: "El Hobbit", author: "J.R.R. Tolkien", genre: "Fantasía", synopsis: "Un viaje inesperado.", price: 20.00, image: "https://encantalibros.com/wp-content/uploads/2024/05/9789505472697.jpg" },
  { title: "1984", author: "George Orwell", genre: "Ciencia", synopsis: "Distopía impactante.", price: 18.50, image: "https://encantalibros.com/wp-content/uploads/2020/12/9788499890944.jpg" },
  { title: "Sherlock Holmes", author: "A. Conan Doyle", genre: "Misterio", synopsis: "Casos brillantes.", price: 22.00, image: "https://static.cegal.es/imagenes/marcadas/9788420/978842067375.gif" },
  { title: "Dune", author: "Frank Herbert", genre: "Ciencia", synopsis: "Mundo desértico épico.", price: 30.00, image: "https://f.fcdn.app/imgs/7b9be0/grupolibros.com.uy/gli/b4e6/webp/catalogo/978846636340297884663634021/345x535/dune-las-cronicas-de-dune-01-edicion-deluxe-dune-las-cronicas-de-dune-01-edicion-deluxe.jpg" },
  { title: "Harry Potter", author: "J.K. Rowling", genre: "Fantasía", synopsis: "Magia y aventura.", price: 25.00, image: "https://static.wikia.nocookie.net/esharrypotter/images/1/1a/Serie_Harry_Potter.gif/revision/latest?cb=20160417194414" },
  { title: "El Código Da Vinci", author: "Dan Brown", genre: "Misterio", synopsis: "Enigma y secretos.", price: 21.50, image: "https://libreriakronos.com/cdn/shop/products/330c0da7fb8f1b934a9d223000e20427_288x.jpg" },
  { title: "Fahrenheit 451", author: "Ray Bradbury", genre: "Ciencia", synopsis: "Sociedad distópica.", price: 19.00, image: "https://libreriakronos.com/cdn/shop/products/4175QdLSMnL._SX326_BO1_204_203_200_328x.jpg" },
  { title: "Crónica de una muerte anunciada", author: "Gabriel García Márquez", genre: "Misterio", synopsis: "Suspenso literario.", price: 23.00, image: "https://libreriaslectura.com/wp-content/uploads/2024/09/9788497592437.jpg" },
  { title: "El Señor de los Anillos", author: "J.R.R. Tolkien", genre: "Fantasía", synopsis: "La épica saga.", price: 35.00, image: "https://pendulo.com/imagenes/9788445/978844501111.GIF" },
  { title: "Neuromante", author: "William Gibson", genre: "Ciencia", synopsis: "Ciberpunk clásico.", price: 27.50, image: "https://www.ccyberdark.net/wp-content/uploads/2021/05/Neuromancer.jpeg" },
  { title: "Moby Dick",author: "Herman Melville",genre: "Aventura",synopsis: "La obsesiva persecución de una ballena blanca.",price: 26.90,image: "https://www.getabstract.com/summary-img/28106-JZXYHOBC.jpg?h=M&b=0"},
  { title: "Cien años de soledad",author: "Gabriel García Márquez",genre: "Realismo Mágico",synopsis: "Las siete generaciones de la familia Buendía en Macondo.",price: 33.50,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/05e887d/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2Fc3%2Fee%2F9a4bd1c94364ad715a4bb5be1da5%2F100soledad.jpg" },
  { title: "Crimen y Castigo",author: "Fiódor Dostoyevski",genre: "Filosofía",synopsis: "Un estudiante pobre comete un asesinato por ideales.",price: 24.00,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/f805d75/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F3c%2F5b%2F8d2c2f4642b8bf40e74f66a56e6e%2Fcrimen.jpg"},
  { title: "Las almas muertas",author: "Nikolái Gógol",genre: "Sátira",synopsis: "Un pícaro viaja comprando los títulos de propiedad de siervos fallecidos.",price: 21.00,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/4ae527f/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F04%2Fbf%2F36e7d91a4ebe935d027ffb86998c%2Falmas.jpg"},
  { title: "Fahrenheit 451",author: "Ray Bradbury",genre: "Ciencia Ficción",synopsis: "Un futuro distópico donde se prohíbe y quema la literatura.",price: 19.50,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/2a72f79/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F5d%2F07%2Fa2b593d14db88efcc85cc29c357e%2F451.jpg"},
  { title: "Cumbres Borrascosas",author: "Emily Brontë",genre: "Romance",synopsis: "Una intensa historia de amor y venganza en los páramos de Yorkshire.",price: 17.80,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/85de646/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F6e%2Fd1%2Ffb164b6d46ccafca31c4e08afc89%2Fcumbres.jpg"},
  { title: "Ensayo sobre la ceguera",author: "José Saramago",genre: "Distopía",synopsis: "Una epidemia de ceguera blanca sume a una ciudad en el caos.",price: 28.00,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/0c7fabd/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F13%2F04%2Fa6bf26a1412385e1bc17d7f62417%2Fceguera.jpg"},
  { title: "La Divina Comedia",author: "Dante Alighieri",genre: "Poesía Épica",synopsis: "Un viaje alegórico a través del Infierno, el Purgatorio y el Paraíso.",price: 39.99,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/6d140b3/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F5d%2F4b%2F04d50b494cfabfa5ff440cb7ed54%2Fdante-1.jpg"},
  { title: "Un Mundo Feliz",author: "Aldous Huxley",genre: "Ciencia Ficción",synopsis: "Una sociedad futura basada en la manipulación genética y la felicidad forzada.",price: 22.00,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/f0ad75f/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F76%2Fe4%2F8d5ee33341bebddebb269a5e6cc1%2Ffeliz.jpg"},
  { title: "Grandes Esperanzas",author: "Charles Dickens",genre: "Clásico",synopsis: "El crecimiento de un huérfano y sus ambiciones sociales.",price: 18.90,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/762355e/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2Ffb%2Fa6%2F3775a3194b199b73fa54528f2e3f%2Fesperanzas.jpg"},
  { title: "La Isla del Tesoro",author: "Robert Louis Stevenson",genre: "Aventura",synopsis: "La búsqueda de un tesoro pirata y la traición de Long John Silver.",price: 15.00,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/dcdc530/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2Fa6%2F43%2F053833e34a96825aabecea5bf45e%2Ftesoro.jpg"},
  { title: "A Sangre Fría",author: "Truman Capote",genre: "No Ficción",synopsis: "Un relato periodístico del brutal asesinato de una familia.",price: 29.50,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/9054a78/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F49%2Fd8%2Fda020e074cd3ad6803474fe4ad32%2Fsangrefria.jpg"},
  { title: "Rayuela",author: "Julio Cortázar",genre: "Experimental",synopsis: "Una antinovela que puede ser leída en dos órdenes distintos.",price: 31.00,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/4362179/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F91%2F0f%2Ff914a382418885506c12d44d2f71%2Frayuela.jpg"},
  { title: "El Principito",author: "Antoine de Saint-Exupéry",genre: "Infantil",synopsis: "Un piloto se encuentra en el desierto con un pequeño príncipe de otro planeta.",price: 14.50,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/f49117e/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F03%2Fbc%2Ff400f6f1498c854cb22ef3ab32b9%2Fprincipito.jpg"},
  { title: "La Regenta",author: "Leopoldo Alas, Clarín",genre: "Realismo",synopsis: "El drama de una mujer en una ciudad de provincias oprimida por la moral.",price: 23.00,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/d9722ee/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2Ff6%2F84%2F53bb385042fdb320870922354d82%2Fregenta.jpg"},
  { title: "La Naranja Mecánica",author: "Anthony Burgess",genre: "Distopía",synopsis: "Violencia juvenil y un experimento de reeducación conductista.",price: 20.50,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/6059334/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F72%2F55%2Fb0937aa54942ab1b778774d41136%2Fnaranja.jpg"},
  { title: "Las Mil y Una Noches",author: "Anónimo",genre: "Folclore",synopsis: "La colección de cuentos de Sherezade para salvar su vida.",price: 40.00,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/871d4a1/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F76%2F77%2Fdedd266c4aaea938d64090e52465%2Fmil.jpg"},
  { title: "Matar un Ruiseñor",author: "Harper Lee",genre: "Drama",synopsis: "Una niña narra la lucha de su padre abogado contra el racismo en el sur de EE. UU.",price: 16.50,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/8ecdec0/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F1d%2F0a%2F5f212e3d4bc2907cc4f7f7ae4dcd%2Fmatar.jpg"},
  { title: "El Aleph",author: "Jorge Luis Borges", genre: "Relato Corto",synopsis: "Una colección de cuentos sobre temas como el tiempo, la eternidad y los laberintos.",price: 25.00,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/da438f3/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F94%2F3b%2Feb9a3e4f4b4ba879df9b3100e8ee%2Faleph.jpg"},
  {title: "Lolita",author: "Vladimir Nabokov",genre: "Controversia",synopsis: "Un profesor se obsesiona con una niña y su relación prohibida.",price: 27.90,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/c39f253/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F9b%2Fa6%2F1a17988046e58feb54526077b916%2Flolita.jpg"},
  {title: "Los Viajes de Gulliver",author: "Jonathan Swift",genre: "Sátira",synopsis: "Las aventuras de un cirujano viajero en tierras fantásticas y alegóricas.",price: 19.00,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/49d49d1/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2Fc7%2F22%2F26882ccd464ba0a8c4c2b9e79844%2Fgulliver.jpg"},
  {title: "Hamlet",author: "William Shakespeare",genre: "Tragedia",synopsis: "Un príncipe danés busca vengar la muerte de su padre.",price: 17.00,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/c39ffa0/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F65%2Ffa%2F35656eba42119611137eb847fcaa%2Fhamlet.jpg"},
  {title: "La Eneida", author: "Virgilio",genre: "Poesía Épica",synopsis: "La fundación de Roma por Eneas, héroe troyano.",price: 36.50,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/552c481/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2Ff6%2Fe3%2Fb1a45e6142b9bfbb4e3a37756590%2Feneida.jpg"},
  {title: "Ulises",author: "James Joyce",genre: "Modernismo",synopsis: "El relato del día de Leopold Bloom en Dublín, con referencias a la Odisea.",price: 38.00,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/2e47f14/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F5b%2Fc6%2Fcd6dc6ef45b5abc65f886193008f%2Fjoyce.jpg"},
  {title: "Frankenstein",author: "Mary Shelley",genre: "Terror",synopsis: "Un científico crea vida con consecuencias trágicas.",price: 18.20,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/9ba55f2/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F83%2Fa3%2Fb9ab1b3d4cae8f54a9351f5b8be2%2Ffrankenstein.jpg"},
  {title: "La Metamorfosis",author: "Franz Kafka",genre: "Absurdo",synopsis: "Un viajante de comercio despierta transformado en un insecto.",price: 15.50,image: "https://assets.brightspot.abebooks.a2z.com/dims4/default/a981d99/2147483647/strip/true/crop/331x500+0+0/resize/700x1058!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2F65%2Fbc%2F53157eed4ba799487c94a7c9f6d0%2Fmetamorfosis.jpg"},
  
];

// Opcional: Si quieres reemplazar la lista inicial completa, usa el nombre de tu array:
// const initialBooks = newClassicBooks;
// =====================================
// 2. Funcionalidad de UI (Menú y Secciones)
// =====================================
function toggleMenu() {
    document.getElementById('nav-menu').classList.toggle('show');
}
function showSection(id) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.innerWidth < 769) {
        document.getElementById('nav-menu').classList.remove('show');
    }
}
// =====================================
// 3. Modal Detalle de Libro
// =====================================
// REEMPLAZO en script.js (Sección 3)
/**
 * Abre el modal de detalle del libro y carga la información.
 * @param {number} index - Índice del libro en el array 'books'.
 */

function openBookDetailModal(index) {
    const book = books[index];
    const detailContent = document.getElementById('bookDetail');
    // INYECTAMOS LA ESTRUCTURA ESPERADA POR EL CSS
    detailContent.innerHTML = `
        <img src="${book.image}" alt="Portada de ${book.title}" class="detail-image">
        <div class="detail-text">
            <p><strong>Género: </strong>${book.genre}</p>
            <h2>${book.title}</h2>
            <h3>Por ${book.author}</h3>
            <div class="detail-synopsis">
                <h4>Sinopsis</h4>
                <p>${book.synopsis}</p>
            </div>
            <span class="detail-price">Bs.${parseFloat(book.price).toFixed(2)}</span>
        </div>
    `;
    const modal = document.getElementById('bookDetailModal');
    modal.classList.remove('hidden'); // Usa la clase .hidden para controlar visibilidad
}
function closeBookDetailModal() {
    document.getElementById('bookDetailModal').classList.add('hidden');
}
// =====================================
// 4. Carrusel Automático de Inicio
// =====================================
let currentSlide = 0;
let carouselInterval;
function initializeCarousel() {
    const carousel = document.querySelector('.main-carousel');
    const dotsContainer = document.querySelector('.carousel-dots');
    carousel.innerHTML = '';
    dotsContainer.innerHTML = '';

    CAROUSEL_IMAGES.forEach((imgUrl, index) => {
        // slide con <img> para evitar problemas de fondo
        const slide = document.createElement('div');
        slide.className = 'carousel-slide';
        // IMG como fallback y accesible
        const img = document.createElement('img');
        img.src = imgUrl;
        img.alt = `Imagen carrusel ${index + 1}`;
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'cover';
        img.style.display = 'block';
        slide.appendChild(img);
        carousel.appendChild(slide);
        const dot = document.createElement('span');
        dot.className = 'dot';
        dot.onclick = () => { showSlide(index); startCarouselAutoPlay(); };
        dotsContainer.appendChild(dot);
    });

    // Asegurar altura mínima si CSS falla
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer && window.innerWidth < 769) {
        carouselContainer.style.height = '260px';
    }

    showSlide(0); // Mostrar la primera diapositiva
    startCarouselAutoPlay();
}
function showSlide(index) {
    const carousel = document.querySelector('.main-carousel');
    const dots = document.querySelectorAll('.dot');
    
    currentSlide = index;
    if (currentSlide >= CAROUSEL_IMAGES.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = CAROUSEL_IMAGES.length - 1;

    const offset = -currentSlide * 100;
    carousel.style.transform = `translateX(${offset}%)`;
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}
function nextSlide() {
    showSlide(currentSlide + 1);
}
function startCarouselAutoPlay() {
    clearInterval(carouselInterval);
    carouselInterval = setInterval(nextSlide, 5000); // Cambia cada 5 segundos
}
// =====================================
// 5. Generación de Código QR
// =====================================

function generateWhatsAppQR() {
// Usamos una API moderna y confiable (ej. goqr.me)
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
// Parámetros: tamaño (s=180), data (d=whatsappUrl)
const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(whatsappUrl)}`;

  document.getElementById('whatsappQr').src = qrApiUrl;
}

// =====================================
// 6. Gestión de Datos (CRUD y LocalStorage)
// =====================================

function saveBooks() {
    localStorage.setItem('books', JSON.stringify(books));
}
function normalizeGenre(text) {
    if (!text) return '';
    return text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .toLowerCase();
}
function addBook(e) {
    e.preventDefault();
    const title = document.getElementById('bookTitle').value.trim();
    const author = document.getElementById('bookAuthor').value.trim();
    const genreInput = document.getElementById('bookGenre').value.trim();
    const image = document.getElementById('bookImage').value.trim();
    const synopsis = document.getElementById('bookSynopsis').value.trim();
    const price = parseFloat(document.getElementById('bookPrice').value).toFixed(2); // Asegurar 2 decimales
    const normalizedGenreName = normalizeGenre(genreInput);
    const displayGenre = normalizedGenreName.charAt(0).toUpperCase() + normalizedGenreName.slice(1);
    const newBook = { title, author, genre: displayGenre, image, synopsis, price };

    if (editingIndex !== null) {
        // Modo Edición
        books[editingIndex] = newBook;
    } else {
        // Modo Agregar
        books.push(newBook);
    }
    editingIndex = null; 
    saveBooks();
    renderAllViews();
    document.getElementById('bookForm').reset();
    document.querySelector('#bookForm button[type="submit"]').textContent = 'Guardar Libro';
}
function deleteBook(index) {
    if (confirm("¿Deseas eliminar este libro? Esta acción no se puede deshacer.")) {
        books.splice(index, 1);
        saveBooks();
        renderAllViews();
        document.getElementById('bookForm').reset();
        document.querySelector('#bookForm button[type="submit"]').textContent = 'Guardar Libro';
        editingIndex = null;
    }
}
// =====================================
// 7. Renderizado (UI de la Librería)
// =====================================
function createBookCard(book, index) {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.setAttribute('data-index', index); // Guardamos el índice para el modal
    card.onclick = () => openBookDetailModal(index);
    card.innerHTML = `
    <img src="${book.image}" alt="Portada de ${book.title}">
    <h4>${book.title}</h4>
    <p>${book.author}</p>
    <p class="price">Bs. ${parseFloat(book.price).toFixed(2)}</p>
`;
    return card;
}
function renderGeneralCarousel(list) {
    const container = document.getElementById('generalCarousel');
    container.innerHTML = '';
         if (list.length === 0) {
    container.innerHTML = '<p class="no-results">No se encontraron libros.</p>';
    container.style.display = 'block';
    return;
}
        else {
        container.style.display = 'block';
    }
    const titleText = document.getElementById('searchInput').value.trim() === ''
    ?` Libros Destacados (${list.length})`
    :` Resultados de Búsqueda (${list.length})`;
    const sectionDiv = document.createElement('div');
    sectionDiv.className = 'carrusel-section';
    sectionDiv.innerHTML = `<div class="genre-title">${titleText}</div>`;
    const carousel = document.createElement('div');
    carousel.className = 'carrusel';
    
    list.forEach(b => {
        const originalIndex = books.findIndex(original => original.title === b.title && original.author === b.author);
        carousel.appendChild(createBookCard(b, originalIndex));
    });

    sectionDiv.appendChild(carousel);
    container.appendChild(sectionDiv);
}
function filterBooks() {
    const term = document.getElementById('searchInput').value.toLowerCase();
    
    if (term.trim() === '') {
        renderGeneralCarousel(books.slice(0, 5));
    } else {
        const filtered = books.filter(b =>
            b.title.toLowerCase().includes(term) ||
            b.author.toLowerCase().includes(term) ||
            b.genre.toLowerCase().includes(term)
        );
        renderGeneralCarousel(filtered);
    }
}
function renderCarousels() {
    const container = document.getElementById('carruseles');
    container.innerHTML = '';
    const grouped = {};
    books.forEach(book => {
        const normalizedGenre = normalizeGenre(book.genre);
        if (!grouped[normalizedGenre]) {
            grouped[normalizedGenre] = {
                displayGenre: book.genre, 
                books: []
            };
        }
        grouped[normalizedGenre].books.push(book);
    });
    for (const key in grouped) {
        const genreData = grouped[key];
        const genreDiv = document.createElement('div');
        genreDiv.className = 'carrusel-section';                                                                               
        genreDiv.innerHTML =`<div class="genre-title">${genreData.displayGenre} (${genreData.books.length} libros)</div>`;
        const carousel = document.createElement('div');
        carousel.className = 'carrusel';
        genreData.books.forEach(b => {
            const originalIndex = books.findIndex(original => original.title === b.title && original.author === b.author);
            carousel.appendChild(createBookCard(b, originalIndex));
        });
        genreDiv.appendChild(carousel);
        container.appendChild(genreDiv);
    }
}
// =====================================
// 8. Administración
// =====================================
// Modal de Acceso (usa adminPassword)
function checkPassword() {
    const input = document.getElementById('adminPass').value;
    const msg = document.getElementById('adminMsg');
    const panel = document.getElementById('adminPanel');

    if (input === adminPassword) {
        panel.classList.remove('hidden');
        msg.textContent = 'Acceso concedido';
        closeAdminModal();
        showSection('administrador');
        renderBookList(); 
    } else {
        msg.textContent = 'Contraseña incorrecta';
        document.getElementById('adminPass').value = '';
        panel.classList.add('hidden');
    }
}
function openAdminModal() {
    document.getElementById('adminModal').classList.remove('hidden');
    document.getElementById('adminPass').focus();
    document.getElementById('adminMsg').textContent = '';
}
function closeAdminModal() {
    document.getElementById('adminModal').classList.add('hidden');
    document.getElementById('adminPass').value = '';
}
// Modal Cambiar Contraseña
function openChangePassModal() {
    document.getElementById('changePassModal').classList.remove('hidden');
    document.getElementById('currentPass').value = '';
    document.getElementById('newPass').value = '';
    document.getElementById('confirmNewPass').value = '';
    document.getElementById('passMsg').textContent = '';
}
function closeChangePassModal() {
    document.getElementById('changePassModal').classList.add('hidden');
}

function changeAdminPassword() {
    const current = document.getElementById('currentPass').value;
    const nuevo = document.getElementById('newPass').value;
    const confirmacion = document.getElementById('confirmNewPass').value;
    const msg = document.getElementById('passMsg');

    if (current !== adminPassword) {
        msg.textContent = 'Error: Contraseña actual incorrecta.';
    } else if (nuevo.length < 6) {
        msg.textContent = 'Error: La nueva contraseña debe tener al menos 6 caracteres.';
    } else if (nuevo !== confirmacion) {
        msg.textContent = 'Error: La nueva contraseña y la confirmación no coinciden.';
    } else {
        adminPassword = nuevo;
        localStorage.setItem('adminPass', nuevo);
        msg.textContent = 'Contraseña actualizada con éxito!';
        msg.style.color = '#4CAF50';
        setTimeout(closeChangePassModal, 2000);
    }
}


// Lógica de Edición y Lista
function editBook(index) {
    const book = books[index];
    editingIndex = index;
    document.getElementById('bookTitle').value = book.title;
    document.getElementById('bookAuthor').value = book.author;
    document.getElementById('bookGenre').value = book.genre;
    document.getElementById('bookImage').value = book.image;
    document.getElementById('bookSynopsis').value = book.synopsis;
    document.getElementById('bookPrice').value = parseFloat(book.price).toFixed(2); // Cargar precio
    document.querySelector('#bookForm button[type="submit"]').textContent = 'Actualizar Libro';
    document.getElementById('bookForm').scrollIntoView({ behavior: 'smooth' });
}

function renderBookList(filterTerm = '') {
    const list = document.getElementById('bookList');
    list.innerHTML = '';
    const term = filterTerm.toLowerCase().trim();

    books.forEach((b, i) => {
      const bookText =`${b.title} (${b.genre}) - $${parseFloat(b.price).toFixed(2)}`;

        // Filtrar
        if (term && !bookText.toLowerCase().includes(term) && !b.author.toLowerCase().includes(term)) {
            return;
        }
        const li = document.createElement('li');
        
        const info = document.createElement('span');
        info.textContent = bookText;
        li.appendChild(info);
        
        const btnContainer = document.createElement('div');
        
        const editBtn = document.createElement('button');
        editBtn.textContent = 'Editar';
        editBtn.className = 'admin-edit-btn';
        editBtn.onclick = () => editBook(i);
        
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Eliminar';
        delBtn.className = 'admin-delete-btn';
        delBtn.onclick = () => deleteBook(i);
        
        btnContainer.appendChild(editBtn);
        btnContainer.appendChild(delBtn);
        li.appendChild(btnContainer);
        list.appendChild(li);
    });
}

function filterAdminList() {
    const term = document.getElementById('adminSearch').value;
    renderBookList(term);
}
// =====================================
// 9. Inicialización
// =====================================
function renderAllViews() {
    renderCarousels();
    renderBookList();
    filterBooks(); 
}
document.addEventListener('DOMContentLoaded', () => {
    // 1. Cargar libros y contraseña
    const storedBooks = localStorage.getItem('books');
    if (storedBooks) {
        books = JSON.parse(storedBooks);
    } else {
        books = initialBooks;
        saveBooks(); 
    }
    // 2. Inicializar componentes de UI
    initializeCarousel();
    generateWhatsAppQR();
    // 3. Renderizar todas las vistas
    renderAllViews();
    // 4. Mostrar la sección 'Inicio' al cargar
    document.getElementById('sobre-nosotros').classList.add('active');
});