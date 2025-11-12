// PetConecta - Main JavaScript File

// ============================================
// GLOBAL STATE MANAGEMENT
// ============================================

const AppState = {
    user: null,
    favorites: [],
    pets: [
        {
            id: 1,
            name: "Thor",
            age: "2 anos",
            gender: "Macho",
            location: "São Paulo, SP",
            species: "Cachorro",
            size: "Grande",
            breed: "Golden Retriever",
            description: "Thor é um cachorro muito carinhoso e brincalhão. Adora crianças e se dá bem com outros animais. Está com todas as vacinas em dia e é castrado. Precisa de espaço para brincar e gastar energia.",
            healthStatus: "Saudável, vacinado e castrado",
            image: "https://images.unsplash.com/photo-1648799834307-97650bbf7298?w=400"
        },
        {
            id: 2,
            name: "Luna",
            age: "1 ano",
            gender: "Fêmea",
            location: "Rio de Janeiro, RJ",
            species: "Gato",
            size: "Pequeno",
            breed: "Siamês",
            description: "Luna é uma gatinha tranquila e independente. Gosta de carinho mas no tempo dela. É muito curiosa e adora explorar. Ideal para apartamentos.",
            healthStatus: "Saudável, vacinada e castrada",
            image: "https://images.unsplash.com/photo-1710997740246-75b30937dd6d?w=400"
        },
        {
            id: 3,
            name: "Max",
            age: "6 meses",
            gender: "Macho",
            location: "Belo Horizonte, MG",
            species: "Cachorro",
            size: "Médio",
            breed: "Vira-lata",
            description: "Max é um filhote cheio de energia! Muito brincalhão e sociável. Está aprendendo comandos básicos e é muito inteligente. Precisa de uma família ativa.",
            healthStatus: "Saudável e vacinado",
            image: "https://images.unsplash.com/photo-1643260218499-ffb487553b6d?w=400"
        },
        {
            id: 4,
            name: "Mia",
            age: "3 meses",
            gender: "Fêmea",
            location: "Curitiba, PR",
            species: "Gato",
            size: "Pequeno",
            breed: "Persa",
            description: "Mia é uma gatinha muito dócil e carinhosa. Adora colo e ronronar. É perfeita para quem procura um companheiro tranquilo e amoroso.",
            healthStatus: "Saudável e vacinada",
            image: "https://images.unsplash.com/photo-1609854893786-d94a8a934644?w=400"
        },
        {
            id: 5,
            name: "Bob",
            age: "4 anos",
            gender: "Macho",
            location: "Porto Alegre, RS",
            species: "Cachorro",
            size: "Médio",
            breed: "Beagle",
            description: "Bob é calmo e educado. Já é adulto e tem um comportamento muito equilibrado. Ótimo para famílias com crianças e idosos. É obediente e companheiro.",
            healthStatus: "Saudável, vacinado e castrado",
            image: "https://images.unsplash.com/photo-1415369629372-26f2fe60c467?w=400"
        },
        {
            id: 6,
            name: "Nina",
            age: "5 anos",
            gender: "Fêmea",
            location: "Salvador, BA",
            species: "Cachorro",
            size: "Pequeno",
            breed: "Poodle",
            description: "Nina é uma cachorrinha muito amorosa. Foi resgatada das ruas e busca um lar definitivo. É grata e carinhosa com quem cuida dela. Ótima companheira.",
            healthStatus: "Saudável, vacinada e castrada",
            image: "https://images.unsplash.com/photo-1703720030633-34bbdcc6abc0?w=400"
        }
    ],

    // Load state from localStorage
    loadState() {
        const savedUser = localStorage.getItem('petconecta_user');
        const savedFavorites = localStorage.getItem('petconecta_favorites');
        
        if (savedUser) {
            this.user = JSON.parse(savedUser);
        }
        if (savedFavorites) {
            this.favorites = JSON.parse(savedFavorites);
        }
    },

    // Save state to localStorage
    saveState() {
        if (this.user) {
            localStorage.setItem('petconecta_user', JSON.stringify(this.user));
        } else {
            localStorage.removeItem('petconecta_user');
        }
        localStorage.setItem('petconecta_favorites', JSON.stringify(this.favorites));
    },

    // UC003 - Login
    login(email, password, type) {
        if (!email || !password) {
            showToast('Por favor, preencha todos os campos', 'error');
            return false;
        }

        this.user = { email, type };
        this.saveState();
        
        const userTypeName = type === 'adopter' ? 'Adotante' : 'Doador';
        showToast(`Bem-vindo, ${userTypeName}!`, 'success');
        return true;
    },

    // UC003 - Logout
    logout() {
        this.user = null;
        this.saveState();
        showToast('Logout realizado com sucesso', 'success');
        updateHeader();
    },

    // UC001 - Toggle Favorite
    toggleFavorite(petId) {
        if (!this.user || this.user.type !== 'adopter') {
            showToast('Você precisa estar logado como adotante para favoritar pets', 'error');
            return;
        }

        const index = this.favorites.indexOf(petId);
        if (index > -1) {
            this.favorites.splice(index, 1);
            showToast('Pet removido dos favoritos', 'success');
        } else {
            this.favorites.push(petId);
            showToast('Pet adicionado aos favoritos com sucesso!', 'success');
        }
        
        this.saveState();
        return this.favorites.includes(petId);
    },

    // Check if pet is favorited
    isFavorite(petId) {
        return this.favorites.includes(petId);
    },

    // Get pet by ID
    getPetById(id) {
        return this.pets.find(pet => pet.id === id);
    },

    // UC005 - Filter pets
    filterPets(filters) {
        return this.pets.filter(pet => {
            if (filters.species && pet.species !== filters.species) return false;
            if (filters.gender && pet.gender !== filters.gender) return false;
            if (filters.location && pet.location !== filters.location) return false;
            return true;
        });
    },

    // Get favorite pets
    getFavoritePets() {
        return this.pets.filter(pet => this.favorites.includes(pet.id));
    }
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.className = `toast show ${type}`;

    setTimeout(() => {
        toast.className = 'toast';
    }, 3000);
}

function updateHeader() {
    const loginBtn = document.getElementById('loginBtn');
    const userMenu = document.getElementById('userMenu');
    const userEmail = document.getElementById('userEmail');
    const dropdownEmail = document.getElementById('dropdownEmail');
    const dropdownUserType = document.getElementById('dropdownUserType');
    const favoritesLink = document.getElementById('favoritesLink');
    const donorLink = document.getElementById('donorLink');

    if (!loginBtn || !userMenu) return;

    if (AppState.user) {
        loginBtn.style.display = 'none';
        userMenu.style.display = 'block';
        
        if (userEmail) userEmail.textContent = AppState.user.email;
        if (dropdownEmail) dropdownEmail.textContent = AppState.user.email;
        if (dropdownUserType) {
            dropdownUserType.textContent = AppState.user.type === 'adopter' ? 'Adotante' : 'Doador';
        }

        // Show/hide menu items based on user type
        if (favoritesLink) {
            favoritesLink.style.display = AppState.user.type === 'adopter' ? 'flex' : 'none';
        }
        if (donorLink) {
            donorLink.style.display = AppState.user.type === 'donor' ? 'flex' : 'none';
        }
    } else {
        loginBtn.style.display = 'inline-flex';
        userMenu.style.display = 'none';
    }
}

// ============================================
// EVENT LISTENERS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Load saved state
    AppState.loadState();
    updateHeader();

    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('show');
            const icon = menuToggle.querySelector('i');
            icon.className = nav.classList.contains('show') ? 'fas fa-times' : 'fas fa-bars';
        });
    }

    // Login button
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            window.location.href = 'login.html';
        });
    }

    // User dropdown menu
    const userBtn = document.getElementById('userBtn');
    const dropdownMenu = document.getElementById('dropdownMenu');
    
    if (userBtn && dropdownMenu) {
        userBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdownMenu.classList.toggle('show');
        });

        document.addEventListener('click', () => {
            dropdownMenu.classList.remove('show');
        });
    }

    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            AppState.logout();
            window.location.href = 'index.html';
        });
    }
});

// ============================================
// HELPER FUNCTIONS FOR PAGES
// ============================================

// UC006 - Request Adoption
function requestAdoption(petId) {
    if (!AppState.user || AppState.user.type !== 'adopter') {
        showToast('Você precisa estar logado como adotante para solicitar adoção', 'error');
        return;
    }

    const pet = AppState.getPetById(petId);
    if (pet) {
        showToast(`Solicitação de adoção para ${pet.name} enviada com sucesso!`, 'success');
    }
}

// UC006 - Contact via WhatsApp
function contactWhatsApp(petId) {
    if (!AppState.user || AppState.user.type !== 'adopter') {
        showToast('Você precisa estar logado como adotante', 'error');
        return;
    }

    const pet = AppState.getPetById(petId);
    if (pet) {
        const message = `Olá! Tenho interesse em adotar o(a) ${pet.name}.`;
        const phoneNumber = "5511999999999";
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, "_blank");
        showToast('Redirecionando para WhatsApp...', 'success');
    }
}

// Create pet card HTML
function createPetCard(pet, showFavoriteBtn = true) {
    const isFav = AppState.isFavorite(pet.id);
    const favoriteBtn = showFavoriteBtn && AppState.user && AppState.user.type === 'adopter' 
        ? `<button class="favorite-btn ${isFav ? 'active' : ''}" onclick="handleFavoriteClick(event, ${pet.id})">
               <i class="fas fa-heart"></i>
           </button>`
        : '';

    return `
        <div class="card pet-card">
            <div class="card-image-wrapper">
                <img src="${pet.image}" alt="${pet.name}" class="card-image">
                <span class="tag tag-primary pet-species">${pet.species}</span>
                ${favoriteBtn}
            </div>
            <div class="card-content">
                <h3>${pet.name}</h3>
                <div class="pet-tags">
                    <span class="tag tag-outline">${pet.age}</span>
                    <span class="tag tag-outline">${pet.gender}</span>
                </div>
                <p class="pet-location">
                    <i class="fas fa-map-marker-alt"></i>
                    ${pet.location}
                </p>
            </div>
            <div class="card-footer">
                <button class="btn btn-primary" style="width: 100%;" onclick="showPetDetails(${pet.id})">
                    Conhecer ${pet.name}
                </button>
            </div>
        </div>
    `;
}

// Handle favorite button click
function handleFavoriteClick(event, petId) {
    event.stopPropagation();
    const isNowFavorite = AppState.toggleFavorite(petId);
    
    // Update button state
    const btn = event.currentTarget;
    if (isNowFavorite) {
        btn.classList.add('active');
    } else {
        btn.classList.remove('active');
    }

    // Reload page if on favorites page
    if (window.location.pathname.includes('favorites.html')) {
        setTimeout(() => window.location.reload(), 500);
    }
}

// Show pet details modal
function showPetDetails(petId) {
    const pet = AppState.getPetById(petId);
    if (!pet) return;

    const isFav = AppState.isFavorite(pet.id);
    
    const modalHTML = `
        <div class="modal-overlay show" id="petModal" onclick="closePetModal(event)">
            <div class="modal" onclick="event.stopPropagation()">
                <div class="modal-header">
                    <h2 class="modal-title">Conheça ${pet.name}</h2>
                    <button onclick="closePetModal()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">&times;</button>
                </div>
                <div class="modal-content">
                    <div class="pet-detail-image">
                        <img src="${pet.image}" alt="${pet.name}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 0.5rem;">
                        <span class="tag tag-primary" style="position: absolute; top: 1rem; right: 1rem;">${pet.species}</span>
                    </div>
                    
                    <div class="pet-info" style="margin-top: 1.5rem;">
                        <h3><i class="fas fa-info-circle" style="color: var(--primary); margin-right: 0.5rem;"></i>Informações</h3>
                        <div class="info-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem;">
                            <div>
                                <p style="color: var(--muted); font-size: 0.875rem;">Idade</p>
                                <span class="tag tag-outline">${pet.age}</span>
                            </div>
                            <div>
                                <p style="color: var(--muted); font-size: 0.875rem;">Sexo</p>
                                <span class="tag tag-outline">${pet.gender}</span>
                            </div>
                            <div>
                                <p style="color: var(--muted); font-size: 0.875rem;">Porte</p>
                                <span class="tag tag-outline">${pet.size}</span>
                            </div>
                            <div>
                                <p style="color: var(--muted); font-size: 0.875rem;">Raça</p>
                                <span class="tag tag-outline">${pet.breed}</span>
                            </div>
                        </div>
                        <p style="margin-top: 1rem; color: var(--muted);">
                            <i class="fas fa-map-marker-alt"></i> ${pet.location}
                        </p>
                    </div>

                    <div class="pet-description" style="margin-top: 1.5rem;">
                        <h3>Sobre ${pet.name}</h3>
                        <p style="color: var(--muted); margin-top: 0.5rem;">${pet.description}</p>
                    </div>

                    <div class="pet-health" style="margin-top: 1.5rem;">
                        <h3>Estado de Saúde</h3>
                        <p style="color: var(--muted); margin-top: 0.5rem;">${pet.healthStatus}</p>
                    </div>

                
                        <button class="btn ${isFav ? 'btn-secondary' : 'btn-outline'}" onclick="toggleFavoriteInModal(${pet.id})" id="modalFavBtn">
                            <i class="fas fa-heart"></i>
                            ${isFav ? 'Favoritado' : 'Favoritar'}
                        </button>
                        <button class="btn btn-outline" style="border-color: #10b981; color: #10b981;" onclick="contactWhatsApp(${pet.id})">
                            <i class="fab fa-whatsapp"></i>
                            Solicitar Adoção
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function closePetModal(event) {
    if (!event || event.target.id === 'petModal') {
        const modal = document.getElementById('petModal');
        if (modal) modal.remove();
    }
}

function toggleFavoriteInModal(petId) {
    const isNowFavorite = AppState.toggleFavorite(petId);
    const btn = document.getElementById('modalFavBtn');
    
    if (btn) {
        btn.className = isNowFavorite ? 'btn btn-secondary' : 'btn btn-outline';
        btn.innerHTML = `<i class="fas fa-heart"></i> ${isNowFavorite ? 'Favoritado' : 'Favoritar'}`;
    }
}

// Export for use in other pages
if (typeof window !== 'undefined') {
    window.AppState = AppState;
    window.showToast = showToast;
    window.updateHeader = updateHeader;
    window.createPetCard = createPetCard;
    window.handleFavoriteClick = handleFavoriteClick;
    window.showPetDetails = showPetDetails;
    window.closePetModal = closePetModal;
    window.toggleFavoriteInModal = toggleFavoriteInModal;
    window.requestAdoption = requestAdoption;
    window.contactWhatsApp = contactWhatsApp;
}
