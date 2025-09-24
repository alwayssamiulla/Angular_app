let cards = [];
let currentEditId = null;

// Sample data
const sampleData = [
    { id: 1, title: "Card 1", description: "This is the description for card 1." },
    { id: 2, title: "Card 2", description: "This is the description for card 2." },
    { id: 3, title: "Card 3", description: "This is the description for card 3." }
];

// Initialize app
function init() {
    loadSampleData();
}

// Load sample data
function loadSampleData() {
    cards = [...sampleData];
    renderCards();
}

// Render all cards
function renderCards() {
    const container = document.getElementById('cardsContainer');
    container.innerHTML = '';
    
    cards.forEach(card => {
        const cardHtml = `
            <div class="col-md-4">
                <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">${card.title}</h5>
                        <p class="card-text">${card.description}</p>
                        <div class="d-flex justify-content-end">
                            <button class="btn btn-primary btn-sm me-2" onclick="openEditModal(${card.id})">
                                <i class="fas fa-edit"></i> Edit
                            </button>
                            <button class="btn btn-danger btn-sm" onclick="deleteCard(${card.id})">
                                <i class="fas fa-trash"></i> Delete
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += cardHtml;
    });
}

// Open modal for editing
function openEditModal(cardId) {
    const card = cards.find(c => c.id === cardId);
    if (card) {
        document.getElementById('cardTitle').value = card.title;
        document.getElementById('cardDescription').value = card.description;
        document.getElementById('modalTitle').textContent = 'Edit Card';
        currentEditId = cardId;
        
        const modal = new bootstrap.Modal(document.getElementById('editModal'));
        modal.show();
    }
}

// Open modal for adding new card
function openAddModal() {
    document.getElementById('cardTitle').value = '';
    document.getElementById('cardDescription').value = '';
    document.getElementById('modalTitle').textContent = 'Add New Card';
    currentEditId = null;
    
    const modal = new bootstrap.Modal(document.getElementById('editModal'));
    modal.show();
}

// Save card (both new and edit)
function saveCard() {
    const title = document.getElementById('cardTitle').value.trim();
    const description = document.getElementById('cardDescription').value.trim();
    
    if (!title || !description) {
        alert('Please fill in both title and description');
        return;
    }
    
    if (currentEditId === null) {
        // Add new card
        const newId = Math.max(...cards.map(c => c.id), 0) + 1;
        cards.push({ id: newId, title, description });
    } else {
        // Update existing card
        const cardIndex = cards.findIndex(c => c.id === currentEditId);
        if (cardIndex !== -1) {
            cards[cardIndex] = { ...cards[cardIndex], title, description };
        }
    }
    
    renderCards();
    bootstrap.Modal.getInstance(document.getElementById('editModal')).hide();
}

// Delete card
function deleteCard(cardId) {
    if (confirm('Are you sure you want to delete this card?')) {
        cards = cards.filter(card => card.id !== cardId);
        renderCards();
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', init);