// Global variables
let items = [];
let editingItemId = null;

// DOM elements
const itemForm = document.getElementById('itemForm');
const itemsTableBody = document.getElementById('itemsTableBody');
const loadingMessage = document.getElementById('loadingMessage');
const errorMessage = document.getElementById('errorMessage');
const noItemsMessage = document.getElementById('noItemsMessage');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');

// API Base URL
const API_BASE_URL = 'http://localhost:3000/api/items';

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    loadItems();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    itemForm.addEventListener('submit', handleFormSubmit);
    cancelBtn.addEventListener('click', cancelEdit);
}

// Load all items from the API
async function loadItems() {
    try {
        showLoading(true);
        const response = await fetch(API_BASE_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        items = await response.json();
        displayItems();
        showLoading(false);
    } catch (error) {
        console.error('Error loading items:', error);
        showError('Failed to load items. Please check if the server is running.');
        showLoading(false);
    }
}

// Display items in the table
function displayItems() {
    if (items.length === 0) {
        itemsTableBody.innerHTML = '';
        noItemsMessage.style.display = 'block';
        return;
    }
    
    noItemsMessage.style.display = 'none';
    
    itemsTableBody.innerHTML = items.map(item => `
        <tr class="item-row" data-id="${item._id}">
            <td>${escapeHtml(item.name)}</td>
            <td>${item.quantity}</td>
            <td>$${item.price.toFixed(2)}</td>
            <td>${item.category ? `<span class="category">${escapeHtml(item.category)}</span>` : '-'}</td>
            <td class="total-value">$${(item.quantity * item.price).toFixed(2)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editItem('${item._id}')">Edit</button>
                    <button class="btn-delete" onclick="deleteItem('${item._id}')">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    // Enhanced validation
    if (!validateForm()) {
        showError('Please fill in all required fields with valid values.');
        return;
    }
    
    const formData = new FormData(itemForm);
    const itemData = {
        name: formData.get('name').trim(),
        quantity: parseInt(formData.get('quantity')),
        price: parseFloat(formData.get('price')),
        category: formData.get('category').trim()
    };
    
    // Additional validation
    if (itemData.quantity < 0 || itemData.price < 0) {
        showError('Quantity and price must be positive numbers.');
        return;
    }
    
    try {
        if (editingItemId) {
            await updateItem(editingItemId, itemData);
            showSuccess('Item updated successfully!');
        } else {
            await createItem(itemData);
            showSuccess('Item added successfully!');
        }
        
        itemForm.reset();
        cancelEdit();
        await loadItems();
        addItemAnimation(); // Add smooth animation
    } catch (error) {
        console.error('Error saving item:', error);
        showError('Failed to save item. Please try again.');
    }
}

// Create new item
async function createItem(itemData) {
    const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(itemData)
    });
    
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create item');
    }
    
    return await response.json();
}

// Update existing item
async function updateItem(itemId, itemData) {
    const response = await fetch(`${API_BASE_URL}/${itemId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(itemData)
    });
    
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update item');
    }
    
    return await response.json();
}

// Delete item
async function deleteItem(itemId) {
    if (!confirm('Are you sure you want to delete this item?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/${itemId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to delete item');
        }
        
        showSuccess('Item deleted successfully!');
        await loadItems();
        addItemAnimation();
    } catch (error) {
        console.error('Error deleting item:', error);
        showError('Failed to delete item. Please try again.');
    }
}

// Edit item
function editItem(itemId) {
    const item = items.find(i => i._id === itemId);
    if (!item) return;
    
    // Populate form with item data
    document.getElementById('itemName').value = item.name;
    document.getElementById('itemQuantity').value = item.quantity;
    document.getElementById('itemPrice').value = item.price;
    document.getElementById('itemCategory').value = item.category || '';
    
    // Update UI for edit mode
    editingItemId = itemId;
    submitBtn.textContent = 'Update Item';
    cancelBtn.style.display = 'inline-block';
    
    // Scroll to form
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
}

// Cancel edit mode
function cancelEdit() {
    editingItemId = null;
    itemForm.reset();
    submitBtn.textContent = 'Add Item';
    cancelBtn.style.display = 'none';
}

// Utility functions
function showLoading(show) {
    loadingMessage.style.display = show ? 'block' : 'none';
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    
    // Hide error after 5 seconds
    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 5000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add some visual feedback for successful operations
function showSuccess(message) {
    // Create a temporary success message
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `✅ ${message}`;
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #38a169 0%, #2f855a 100%);
        color: white;
        padding: 20px 25px;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(56, 161, 105, 0.3);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        font-weight: 600;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255,255,255,0.2);
    `;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => successDiv.remove(), 300);
    }, 3000);
}

// Add smooth animations
function addItemAnimation() {
    const rows = document.querySelectorAll('.item-row');
    rows.forEach((row, index) => {
        row.style.opacity = '0';
        row.style.transform = 'translateY(20px)';
        setTimeout(() => {
            row.style.transition = 'all 0.5s ease';
            row.style.opacity = '1';
            row.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Enhanced form validation with visual feedback
function validateForm() {
    const inputs = itemForm.querySelectorAll('input[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        const value = input.value.trim();
        if (!value || (input.type === 'number' && parseFloat(value) < 0)) {
            input.style.borderColor = '#e53e3e';
            input.style.boxShadow = '0 0 0 4px rgba(229, 62, 62, 0.1)';
            isValid = false;
        } else {
            input.style.borderColor = '#e2e8f0';
            input.style.boxShadow = 'none';
        }
    });
    
    return isValid;
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
    
    .item-row {
        transition: all 0.3s ease;
    }
    
    .item-row:hover {
        transform: translateY(-2px) scale(1.01);
    }
`;
document.head.appendChild(style);
