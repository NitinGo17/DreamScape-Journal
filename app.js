// DreamScape Journal - Complete Application Logic
class DreamScapeJournal {
    constructor() {
        this.currentSection = 'home';
        this.isDrawing = false;
        this.canvas = null;
        this.ctx = null;
        this.brushSize = 5;
        this.brushColor = '#6B73FF';
        this.isEraser = false;
        this.todos = [];
        this.streakData = { current: 0, dates: [] };
        this.currentMood = 3;
        this.journalEntries = [];
        this.uploadedImages = [];
        this.drawings = [];
        this.typewriterEnabled = true;
        this.typingSpeed = 50;
        this.lastTypingTime = 0;
        
        // AI Assistant data
        this.aiPrompts = [
            "What's on your mind today?",
            "How are you feeling right now?",
            "What inspired you today?",
            "What are you grateful for?",
            "What challenges did you face today?",
            "Tell me about your dreams and aspirations.",
            "What made you smile today?",
            "How can you make tomorrow better?"
        ];
        
        // Initialize when DOM is ready
        this.waitForDOM();
    }

    waitForDOM() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                setTimeout(() => this.init(), 100);
            });
        } else {
            setTimeout(() => this.init(), 100);
        }
    }

    init() {
        console.log('Initializing DreamScape Journal...');
        
        try {
            // Initialize all components
            this.createParticles();
            this.setupNavigation();
            this.setupTypingAnimation();
            this.setupTypewriterJournal();
            this.setupCanvas();
            this.setupImageUpload();
            this.setupAIAssistant();
            this.setupProductivity();
            this.setupModals();
            this.setupHelpAvatar();
            this.setupSoundEffects();
            this.loadData();
            this.updateDateTime();
            
            // Show home section by default
            this.showSection('home');
            
            // Auto-save every 30 seconds
            setInterval(() => this.saveData(), 30000);
            
            console.log('DreamScape Journal initialized successfully!');
        } catch (error) {
            console.error('Error initializing DreamScape Journal:', error);
        }
    }

    // Particle Background Animation
    createParticles() {
        const particleContainer = document.getElementById('particles-bg');
        if (!particleContainer) return;
        
        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.animationDuration = (3 + Math.random() * 4) + 's';
            particleContainer.appendChild(particle);
        }
    }

    // Navigation System - FIXED
    setupNavigation() {
        console.log('Setting up navigation...');
        
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const section = link.dataset.section;
                console.log('Navigation clicked:', section);
                this.showSection(section);
                this.updateActiveNav(link);
            });
        });
        
        // Start journaling button - FIXED
        const startButton = document.getElementById('start-journaling');
        if (startButton) {
            startButton.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Start journaling clicked');
                this.showSection('journal');
                this.updateActiveNav(document.querySelector('[data-section="journal"]'));
            });
        }
        
        // Theme toggle
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.toggleTheme();
            });
        }
    }

    // FIXED: Section navigation
    showSection(sectionId) {
        console.log('Showing section:', sectionId);
        
        // Hide all sections
        const allSections = document.querySelectorAll('.section');
        allSections.forEach(section => {
            section.classList.remove('active');
            section.style.display = 'none';
        });
        
        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            targetSection.style.display = 'block';
            this.currentSection = sectionId;
            
            // Special handling for canvas section
            if (sectionId === 'doodle') {
                setTimeout(() => {
                    this.initCanvas();
                    this.setupCanvas();
                }, 200);
            }
            
            console.log('Section shown successfully:', sectionId);
        } else {
            console.error('Section not found:', sectionId);
        }
    }

    updateActiveNav(activeLink) {
        const allNavLinks = document.querySelectorAll('.nav-link');
        allNavLinks.forEach(link => link.classList.remove('active'));
        if (activeLink) activeLink.classList.add('active');
    }

    // Typing Animation for Hero
    setupTypingAnimation() {
        const texts = [
            "Where dreams meet words...",
            "Your magical space for thoughts...",
            "Express yourself freely...",
            "Every word matters here..."
        ];
        
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const typedTextElement = document.querySelector('.typed-text');
        
        if (!typedTextElement) return;
        
        const type = () => {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                typedTextElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typedTextElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }
            
            if (!isDeleting && charIndex === currentText.length) {
                setTimeout(() => isDeleting = true, 2000);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
            }
            
            const typeSpeed = isDeleting ? 50 : 100;
            setTimeout(type, typeSpeed);
        };
        
        type();
    }

    // Typewriter Journal Implementation
    setupTypewriterJournal() {
        const editor = document.getElementById('journal-editor');
        const wordCount = document.getElementById('word-count');
        const fabMain = document.getElementById('fab-main');
        const fabMenu = document.getElementById('fab-menu');
        
        if (!editor) return;
        
        // Typewriter effect on input
        editor.addEventListener('input', (e) => {
            const text = editor.textContent || editor.innerText || '';
            const words = text.trim() ? text.trim().split(/\s+/).length : 0;
            if (wordCount) {
                wordCount.textContent = words;
            }
            
            // Play typewriter sound
            this.playTypewriterSound();
        });

        // Enhanced typewriter effect
        editor.addEventListener('keydown', (e) => {
            if (this.typewriterEnabled) {
                setTimeout(() => {
                    this.playTypewriterSound();
                }, 10);
            }
        });
        
        // Toolbar functionality
        const toolButtons = document.querySelectorAll('.tool-btn[data-command]');
        toolButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const command = btn.dataset.command;
                document.execCommand(command, false, null);
                editor.focus();
            });
        });
        
        // Emoji button
        const emojiBtn = document.querySelector('.emoji-btn');
        if (emojiBtn) {
            emojiBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showEmojiPicker();
            });
        }
        
        // Floating Action Button
        if (fabMain && fabMenu) {
            fabMain.addEventListener('click', (e) => {
                e.preventDefault();
                fabMenu.classList.toggle('active');
                fabMain.style.transform = fabMenu.classList.contains('active') ? 
                    'rotate(45deg) scale(1.1)' : 'rotate(0deg) scale(1)';
            });
        }
        
        // FAB Actions
        const fabItems = document.querySelectorAll('.fab-item');
        fabItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const action = item.dataset.action;
                this.handleFabAction(action);
            });
        });
        
        // Auto-save on blur
        editor.addEventListener('blur', () => {
            this.saveJournalEntry();
        });
    }

    handleFabAction(action) {
        switch (action) {
            case 'emoji':
                this.showEmojiPicker();
                break;
            case 'image':
                this.showImageUpload();
                break;
            case 'mood':
                this.showSection('productivity');
                this.updateActiveNav(document.querySelector('[data-section="productivity"]'));
                break;
            case 'save':
                this.saveJournalEntry();
                this.showNotification('Entry saved! ✨');
                break;
        }
        
        // Close FAB menu
        const fabMenu = document.getElementById('fab-menu');
        const fabMain = document.getElementById('fab-main');
        if (fabMenu && fabMain) {
            fabMenu.classList.remove('active');
            fabMain.style.transform = 'rotate(0deg) scale(1)';
        }
    }

    // Canvas Drawing Implementation - FIXED
    setupCanvas() {
        const brushSizeSlider = document.getElementById('brush-size');
        const sizePreview = document.getElementById('size-preview');
        const colorSwatches = document.querySelectorAll('.color-swatch');
        const eraserTool = document.getElementById('eraser-tool');
        const clearCanvas = document.getElementById('clear-canvas');
        const saveDoodle = document.getElementById('save-doodle');
        
        // Brush size
        if (brushSizeSlider && sizePreview) {
            brushSizeSlider.addEventListener('input', (e) => {
                this.brushSize = e.target.value;
                sizePreview.style.width = this.brushSize + 'px';
                sizePreview.style.height = this.brushSize + 'px';
            });
            
            // Initialize size preview
            sizePreview.style.width = this.brushSize + 'px';
            sizePreview.style.height = this.brushSize + 'px';
        }
        
        // Color selection
        colorSwatches.forEach(swatch => {
            swatch.addEventListener('click', (e) => {
                e.preventDefault();
                colorSwatches.forEach(s => s.classList.remove('active'));
                swatch.classList.add('active');
                this.brushColor = swatch.dataset.color;
                this.isEraser = false;
                if (eraserTool) {
                    eraserTool.classList.remove('active');
                }
            });
        });
        
        // Eraser
        if (eraserTool) {
            eraserTool.addEventListener('click', (e) => {
                e.preventDefault();
                this.isEraser = !this.isEraser;
                eraserTool.classList.toggle('active');
            });
        }
        
        // Clear canvas
        if (clearCanvas) {
            clearCanvas.addEventListener('click', (e) => {
                e.preventDefault();
                if (confirm('Clear all drawings? This cannot be undone.')) {
                    this.clearCanvas();
                }
            });
        }
        
        // Save doodle
        if (saveDoodle) {
            saveDoodle.addEventListener('click', (e) => {
                e.preventDefault();
                this.saveDoodleToEntry();
            });
        }
    }

    initCanvas() {
        const canvas = document.getElementById('doodle-canvas');
        const overlay = document.getElementById('canvas-overlay');
        
        if (!canvas) {
            console.error('Canvas element not found');
            return;
        }
        
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        
        // Set canvas size
        const container = canvas.parentElement;
        const rect = container.getBoundingClientRect();
        canvas.width = Math.min(800, rect.width - 40);
        canvas.height = Math.min(600, rect.height - 40);
        
        // Set white background
        this.ctx.fillStyle = 'white';
        this.ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Drawing event listeners
        canvas.addEventListener('mousedown', (e) => this.startDrawing(e));
        canvas.addEventListener('mousemove', (e) => this.draw(e));
        canvas.addEventListener('mouseup', () => this.stopDrawing());
        canvas.addEventListener('mouseout', () => this.stopDrawing());
        
        // Touch events for mobile
        canvas.addEventListener('touchstart', (e) => this.handleTouch(e));
        canvas.addEventListener('touchmove', (e) => this.handleTouch(e));
        canvas.addEventListener('touchend', () => this.stopDrawing());
        
        // Hide overlay on first interaction
        const hideOverlay = () => {
            if (overlay) {
                overlay.classList.add('hidden');
            }
        };
        
        canvas.addEventListener('mousedown', hideOverlay, { once: true });
        canvas.addEventListener('touchstart', hideOverlay, { once: true });
        
        console.log('Canvas initialized successfully');
    }

    startDrawing(e) {
        this.isDrawing = true;
        this.draw(e);
    }

    draw(e) {
        if (!this.isDrawing || !this.ctx) return;
        
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        this.ctx.lineWidth = this.brushSize;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
        
        if (this.isEraser) {
            this.ctx.globalCompositeOperation = 'destination-out';
        } else {
            this.ctx.globalCompositeOperation = 'source-over';
            this.ctx.strokeStyle = this.brushColor;
            this.ctx.shadowColor = this.brushColor;
            this.ctx.shadowBlur = 2;
        }
        
        this.ctx.lineTo(x, y);
        this.ctx.stroke();
        this.ctx.beginPath();
        this.ctx.moveTo(x, y);
    }

    stopDrawing() {
        if (this.isDrawing && this.ctx) {
            this.isDrawing = false;
            this.ctx.beginPath();
        }
    }

    handleTouch(e) {
        e.preventDefault();
        const touch = e.touches[0];
        const mouseEvent = new MouseEvent(e.type === 'touchstart' ? 'mousedown' : 
                                        e.type === 'touchmove' ? 'mousemove' : 'mouseup', {
            clientX: touch.clientX,
            clientY: touch.clientY
        });
        this.canvas.dispatchEvent(mouseEvent);
    }

    clearCanvas() {
        if (this.ctx) {
            this.ctx.fillStyle = 'white';
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            this.showNotification('Canvas cleared! 🎨');
        }
    }

    saveDoodleToEntry() {
        if (this.canvas) {
            const dataURL = this.canvas.toDataURL();
            const drawing = {
                id: Date.now(),
                data: dataURL,
                timestamp: new Date().toISOString()
            };
            
            this.drawings.push(drawing);
            this.saveData();
            this.showNotification('Doodle saved to your journal! ✨');
        }
    }

    // Image Upload Implementation - FIXED
    setupImageUpload() {
        const imageDropZone = document.getElementById('image-drop-zone');
        const imageInput = document.getElementById('image-input');
        const imagePreview = document.getElementById('image-preview');
        const saveImagesBtn = document.getElementById('save-images');
        
        if (!imageDropZone || !imageInput) return;
        
        // Click to select files
        imageDropZone.addEventListener('click', () => {
            imageInput.click();
        });
        
        // File input change
        imageInput.addEventListener('change', (e) => {
            this.handleImageFiles(e.target.files);
        });
        
        // Drag and drop
        imageDropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            imageDropZone.style.borderColor = '#ff6b9d';
            imageDropZone.style.background = 'rgba(255, 107, 157, 0.1)';
        });
        
        imageDropZone.addEventListener('dragleave', (e) => {
            e.preventDefault();
            imageDropZone.style.borderColor = 'var(--glass-border)';
            imageDropZone.style.background = 'transparent';
        });
        
        imageDropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            imageDropZone.style.borderColor = 'var(--glass-border)';
            imageDropZone.style.background = 'transparent';
            this.handleImageFiles(e.dataTransfer.files);
        });
        
        // Save images to entry
        if (saveImagesBtn) {
            saveImagesBtn.addEventListener('click', () => {
                this.saveImagesToEntry();
            });
        }
    }

    handleImageFiles(files) {
        const imagePreview = document.getElementById('image-preview');
        if (!imagePreview) return;
        
        Array.from(files).forEach(file => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const imageData = {
                        id: Date.now() + Math.random(),
                        data: e.target.result,
                        name: file.name,
                        type: file.type,
                        size: file.size
                    };
                    
                    this.uploadedImages.push(imageData);
                    this.renderImagePreview();
                };
                reader.readAsDataURL(file);
            }
        });
    }

    renderImagePreview() {
        const imagePreview = document.getElementById('image-preview');
        if (!imagePreview) return;
        
        imagePreview.innerHTML = '';
        
        this.uploadedImages.forEach(image => {
            const previewItem = document.createElement('div');
            previewItem.className = 'image-preview-item';
            previewItem.innerHTML = `
                <img src="${image.data}" alt="${image.name}">
                <button class="image-remove" data-id="${image.id}">×</button>
            `;
            
            const removeBtn = previewItem.querySelector('.image-remove');
            removeBtn.addEventListener('click', () => {
                this.removeImage(image.id);
            });
            
            imagePreview.appendChild(previewItem);
        });
    }

    removeImage(id) {
        this.uploadedImages = this.uploadedImages.filter(img => img.id !== id);
        this.renderImagePreview();
    }

    saveImagesToEntry() {
        if (this.uploadedImages.length > 0) {
            this.saveData();
            this.showNotification(`${this.uploadedImages.length} image(s) saved to your journal! 📸`);
            this.closeModal(document.getElementById('image-modal'));
        }
    }

    showImageUpload() {
        const modal = document.getElementById('image-modal');
        if (modal) {
            modal.classList.add('active');
        }
    }

    // AI Assistant Implementation - FIXED
    setupAIAssistant() {
        const chatInput = document.getElementById('chat-input');
        const sendBtn = document.getElementById('send-chat');
        const helpAvatar = document.getElementById('help-avatar');
        
        if (sendBtn) {
            sendBtn.addEventListener('click', () => {
                this.sendChatMessage();
            });
        }
        
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendChatMessage();
                }
            });
        }
        
        if (helpAvatar) {
            helpAvatar.addEventListener('click', () => {
                this.showAIChat();
            });
        }
    }

    showAIChat() {
        const modal = document.getElementById('chat-modal');
        if (modal) {
            modal.classList.add('active');
            this.initAIChat();
        }
    }

    initAIChat() {
        const chatMessages = document.getElementById('chat-messages');
        if (!chatMessages) return;
        
        // Clear previous messages
        chatMessages.innerHTML = '';
        
        // Add welcome message
        const welcomeMessage = document.createElement('div');
        welcomeMessage.className = 'chat-message ai';
        welcomeMessage.textContent = "Hello! I'm your Dream AI Assistant. I'm here to help you with your journaling journey. What would you like to talk about today?";
        chatMessages.appendChild(welcomeMessage);
        
        // Add a random prompt
        setTimeout(() => {
            const randomPrompt = this.aiPrompts[Math.floor(Math.random() * this.aiPrompts.length)];
            const promptMessage = document.createElement('div');
            promptMessage.className = 'chat-message ai';
            promptMessage.textContent = randomPrompt;
            chatMessages.appendChild(promptMessage);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1000);
    }

    sendChatMessage() {
        const chatInput = document.getElementById('chat-input');
        const chatMessages = document.getElementById('chat-messages');
        
        if (!chatInput || !chatMessages) return;
        
        const message = chatInput.value.trim();
        if (!message) return;
        
        // Add user message
        const userMessage = document.createElement('div');
        userMessage.className = 'chat-message user';
        userMessage.textContent = message;
        chatMessages.appendChild(userMessage);
        
        // Clear input
        chatInput.value = '';
        
        // Simulate AI response
        setTimeout(() => {
            const aiResponse = this.generateAIResponse(message);
            const aiMessage = document.createElement('div');
            aiMessage.className = 'chat-message ai';
            aiMessage.textContent = aiResponse;
            chatMessages.appendChild(aiMessage);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1000);
        
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    generateAIResponse(userMessage) {
        const responses = {
            greeting: [
                "Hello! It's wonderful to connect with you today. How are you feeling?",
                "Hi there! I'm so glad you're here. What's on your mind?",
                "Greetings! I'm excited to help you explore your thoughts today."
            ],
            feeling: [
                "Thank you for sharing that with me. Your feelings are completely valid.",
                "I appreciate you opening up. It takes courage to express how you feel.",
                "That sounds like a meaningful experience. How did it make you feel?"
            ],
            goals: [
                "That's a wonderful goal! What's one small step you could take today?",
                "I love your ambition! How can you break this down into manageable pieces?",
                "That sounds exciting! What's motivating you to pursue this?"
            ],
            gratitude: [
                "Gratitude is such a powerful practice. What else brings you joy?",
                "That's beautiful! Focusing on what we're grateful for can shift our entire perspective.",
                "I'm happy to hear about the positive things in your life. Keep celebrating them!"
            ],
            challenges: [
                "Challenges can be tough, but they also help us grow. What have you learned?",
                "I hear you. Sometimes life presents us with difficult situations. You're stronger than you know.",
                "It's okay to feel overwhelmed sometimes. What support do you have available?"
            ],
            default: [
                "That's really interesting. Tell me more about how that makes you feel.",
                "I appreciate you sharing that with me. What would you like to explore further?",
                "That sounds meaningful. How does this relate to your current journey?",
                "Thank you for opening up. Your thoughts and experiences matter.",
                "I'm here to listen and support you. What else would you like to talk about?"
            ]
        };
        
        const message = userMessage.toLowerCase();
        
        // Simple keyword matching for AI responses
        if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
            return this.getRandomResponse(responses.greeting);
        } else if (message.includes('feel') || message.includes('emotion') || message.includes('sad') || message.includes('happy')) {
            return this.getRandomResponse(responses.feeling);
        } else if (message.includes('goal') || message.includes('dream') || message.includes('want') || message.includes('hope')) {
            return this.getRandomResponse(responses.goals);
        } else if (message.includes('thank') || message.includes('grateful') || message.includes('appreciate')) {
            return this.getRandomResponse(responses.gratitude);
        } else if (message.includes('difficult') || message.includes('hard') || message.includes('challenge') || message.includes('problem')) {
            return this.getRandomResponse(responses.challenges);
        } else {
            return this.getRandomResponse(responses.default);
        }
    }

    getRandomResponse(responses) {
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Productivity Features - FIXED
    setupProductivity() {
        this.setupTodoList();
        this.setupStreakCounter();
        this.setupMoodTracker();
    }

    setupTodoList() {
        const todoInput = document.getElementById('todo-input');
        const addTodoBtn = document.getElementById('add-todo');
        
        if (addTodoBtn) {
            addTodoBtn.addEventListener('click', () => {
                this.addTodo();
            });
        }
        
        if (todoInput) {
            todoInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.addTodo();
                }
            });
        }
        
        this.renderTodos();
    }

    addTodo() {
        const input = document.getElementById('todo-input');
        if (!input) return;
        
        const text = input.value.trim();
        
        if (text) {
            const todo = {
                id: Date.now(),
                text: text,
                completed: false,
                createdAt: new Date().toISOString()
            };
            
            this.todos.push(todo);
            input.value = '';
            this.renderTodos();
            this.saveData();
            this.showNotification('Todo added! ✅');
        }
    }

    renderTodos() {
        const todoList = document.getElementById('todo-list');
        if (!todoList) return;
        
        todoList.innerHTML = '';
        
        this.todos.forEach(todo => {
            const todoItem = document.createElement('div');
            todoItem.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            todoItem.innerHTML = `
                <div class="todo-checkbox ${todo.completed ? 'checked' : ''}" 
                     data-id="${todo.id}"></div>
                <span class="todo-text">${todo.text}</span>
                <button class="todo-delete" data-id="${todo.id}">🗑️</button>
            `;
            
            const checkbox = todoItem.querySelector('.todo-checkbox');
            const deleteBtn = todoItem.querySelector('.todo-delete');
            
            if (checkbox) {
                checkbox.addEventListener('click', () => {
                    this.toggleTodo(todo.id);
                });
            }
            
            if (deleteBtn) {
                deleteBtn.addEventListener('click', () => {
                    this.deleteTodo(todo.id);
                });
            }
            
            todoList.appendChild(todoItem);
        });
    }

    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.renderTodos();
            this.saveData();
            
            if (todo.completed) {
                this.showNotification('Great job! 🎉');
                this.createCelebrationEffect();
            }
        }
    }

    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.renderTodos();
        this.saveData();
        this.showNotification('Todo deleted! 🗑️');
    }

    setupStreakCounter() {
        this.updateStreakDisplay();
        this.renderStreakCalendar();
    }

    updateStreakDisplay() {
        const streakNumber = document.getElementById('current-streak');
        const streakFlame = document.getElementById('streak-flame');
        
        if (streakNumber) {
            streakNumber.textContent = this.streakData.current;
        }
        
        if (streakFlame) {
            if (this.streakData.current > 0) {
                streakFlame.style.animation = 'flicker 1s ease-in-out infinite alternate';
                streakFlame.style.opacity = '1';
            } else {
                streakFlame.style.animation = 'none';
                streakFlame.style.opacity = '0.5';
            }
        }
    }

    renderStreakCalendar() {
        const calendar = document.getElementById('streak-calendar');
        if (!calendar) return;
        
        calendar.innerHTML = '';
        
        // Get last 14 days
        const days = [];
        for (let i = 13; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            days.push(date);
        }
        
        days.forEach(date => {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            dayElement.textContent = date.getDate();
            
            const dateString = date.toISOString().split('T')[0];
            if (this.streakData.dates.includes(dateString)) {
                dayElement.classList.add('streak');
            }
            
            if (date.toDateString() === new Date().toDateString()) {
                dayElement.classList.add('today');
            }
            
            calendar.appendChild(dayElement);
        });
    }

    incrementStreak() {
        const today = new Date().toISOString().split('T')[0];
        if (!this.streakData.dates.includes(today)) {
            this.streakData.dates.push(today);
            this.streakData.current = this.calculateCurrentStreak();
            this.updateStreakDisplay();
            this.renderStreakCalendar();
            this.saveData();
        }
    }

    calculateCurrentStreak() {
        const today = new Date();
        let streak = 0;
        
        for (let i = 0; i < 365; i++) {
            const checkDate = new Date(today);
            checkDate.setDate(checkDate.getDate() - i);
            const dateString = checkDate.toISOString().split('T')[0];
            
            if (this.streakData.dates.includes(dateString)) {
                streak++;
            } else {
                break;
            }
        }
        
        return streak;
    }

    setupMoodTracker() {
        const moodSlider = document.getElementById('mood-slider');
        const moodEmojis = document.querySelectorAll('.mood-emoji');
        const currentMoodDisplay = document.getElementById('current-mood');
        const moodText = document.getElementById('mood-text');
        
        const moodData = {
            1: { emoji: '😢', text: 'Feeling down', color: '#ff6b6b' },
            2: { emoji: '😕', text: 'Not great', color: '#ffa726' },
            3: { emoji: '😐', text: 'Okay', color: '#ffee58' },
            4: { emoji: '😊', text: 'Feeling good!', color: '#66bb6a' },
            5: { emoji: '😄', text: 'Amazing!', color: '#42a5f5' }
        };
        
        const updateMoodDisplay = (mood) => {
            this.currentMood = mood;
            const data = moodData[mood];
            
            if (currentMoodDisplay) {
                currentMoodDisplay.textContent = data.emoji;
            }
            
            if (moodText) {
                moodText.textContent = data.text;
            }
            
            moodEmojis.forEach((emoji, index) => {
                emoji.classList.toggle('active', index + 1 === mood);
            });
            
            this.saveData();
        };
        
        if (moodSlider) {
            moodSlider.addEventListener('input', (e) => {
                updateMoodDisplay(parseInt(e.target.value));
            });
        }
        
        moodEmojis.forEach((emoji, index) => {
            emoji.addEventListener('click', () => {
                const mood = index + 1;
                if (moodSlider) {
                    moodSlider.value = mood;
                }
                updateMoodDisplay(mood);
            });
        });
        
        updateMoodDisplay(this.currentMood);
    }

    // Modals - FIXED
    setupModals() {
        this.setupEmojiModal();
        this.setupImageModal();
        this.setupChatModal();
    }

    setupEmojiModal() {
        const modal = document.getElementById('emoji-modal');
        const closeBtn = document.getElementById('close-emoji-modal');
        const emojiGrid = document.getElementById('emoji-grid');
        
        if (!modal || !emojiGrid) return;
        
        const emojis = [
            '😀', '😁', '😂', '🤣', '😃', '😄', '😅', '😆', '😉', '😊',
            '😋', '😎', '😍', '🥰', '😘', '😗', '☺️', '😚', '😙', '🥲',
            '😋', '😛', '😜', '🤪', '😝', '🤑', '🤗', '🤭', '🤫', '🤔',
            '🤐', '🤨', '😐', '😑', '😶', '😏', '😒', '🙄', '😬', '🤥',
            '😌', '😔', '😪', '🤤', '😴', '😷', '🤒', '🤕', '🤢', '🤮',
            '🎉', '🎊', '💖', '💕', '💓', '💗', '💘', '💝', '💞', '💟',
            '⭐', '🌟', '✨', '🌙', '☀️', '🌈', '🦄', '🍀', '🌸', '🌺'
        ];
        
        emojiGrid.innerHTML = '';
        emojis.forEach(emoji => {
            const button = document.createElement('button');
            button.className = 'emoji-item';
            button.textContent = emoji;
            button.addEventListener('click', () => {
                this.insertEmoji(emoji);
                this.closeModal(modal);
            });
            emojiGrid.appendChild(button);
        });
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.closeModal(modal);
            });
        }
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal(modal);
            }
        });
    }

    setupImageModal() {
        const modal = document.getElementById('image-modal');
        const closeBtn = document.getElementById('close-image-modal');
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.closeModal(modal);
            });
        }
        
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal);
                }
            });
        }
    }

    setupChatModal() {
        const modal = document.getElementById('chat-modal');
        const closeBtn = document.getElementById('close-chat-modal');
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.closeModal(modal);
            });
        }
        
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal);
                }
            });
        }
    }

    showEmojiPicker() {
        const modal = document.getElementById('emoji-modal');
        if (modal) {
            modal.classList.add('active');
        }
    }

    insertEmoji(emoji) {
        const editor = document.getElementById('journal-editor');
        if (!editor) return;
        
        editor.focus();
        
        const selection = window.getSelection();
        if (selection.rangeCount > 0) {
            const range = selection.getRangeAt(0);
            range.deleteContents();
            range.insertNode(document.createTextNode(emoji));
            range.collapse(false);
            selection.removeAllRanges();
            selection.addRange(range);
        } else {
            editor.innerHTML += emoji;
        }
        
        editor.dispatchEvent(new Event('input', { bubbles: true }));
    }

    closeModal(modal) {
        if (modal) {
            modal.classList.remove('active');
        }
    }

    // Help Avatar - FIXED
    setupHelpAvatar() {
        const avatar = document.getElementById('help-avatar');
        
        if (!avatar) return;
        
        // Show help on first visit
        setTimeout(() => {
            if (!localStorage.getItem('dreamscape_visited')) {
                this.showNotification('Click the star in the bottom left for AI assistance! 🌟');
                localStorage.setItem('dreamscape_visited', 'true');
            }
        }, 3000);
    }

    // Sound Effects
    setupSoundEffects() {
        this.typingSound = document.getElementById('typing-sound');
        this.lastTypingTime = 0;
    }

    playTypewriterSound() {
        const now = Date.now();
        if (now - this.lastTypingTime > 50) {
            this.lastTypingTime = now;
            if (this.typingSound) {
                this.typingSound.currentTime = 0;
                this.typingSound.play().catch(() => {});
            }
        }
    }

    // Data Management
    saveData() {
        const data = {
            todos: this.todos,
            streakData: this.streakData,
            currentMood: this.currentMood,
            journalEntries: this.journalEntries,
            uploadedImages: this.uploadedImages,
            drawings: this.drawings,
            lastSaved: new Date().toISOString()
        };
        
        localStorage.setItem('dreamscape_data', JSON.stringify(data));
    }

    loadData() {
        const savedData = localStorage.getItem('dreamscape_data');
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                this.todos = data.todos || [];
                this.streakData = data.streakData || { current: 0, dates: [] };
                this.currentMood = data.currentMood || 3;
                this.journalEntries = data.journalEntries || [];
                this.uploadedImages = data.uploadedImages || [];
                this.drawings = data.drawings || [];
                
                // Recalculate streak
                this.streakData.current = this.calculateCurrentStreak();
                
                // Update UI
                this.renderTodos();
                this.updateStreakDisplay();
                this.renderStreakCalendar();
            } catch (error) {
                console.error('Error loading saved data:', error);
            }
        }
    }

    saveJournalEntry() {
        const editor = document.getElementById('journal-editor');
        if (!editor) return;
        
        const content = editor.innerHTML;
        
        if (content.trim()) {
            const today = new Date().toISOString().split('T')[0];
            const existingEntry = this.journalEntries.find(entry => entry.date === today);
            
            if (existingEntry) {
                existingEntry.content = content;
                existingEntry.mood = this.currentMood;
                existingEntry.images = [...this.uploadedImages];
                existingEntry.drawings = [...this.drawings];
                existingEntry.updatedAt = new Date().toISOString();
            } else {
                this.journalEntries.push({
                    id: Date.now(),
                    date: today,
                    content: content,
                    mood: this.currentMood,
                    images: [...this.uploadedImages],
                    drawings: [...this.drawings],
                    createdAt: new Date().toISOString()
                });
                
                this.incrementStreak();
            }
            
            this.saveData();
        }
    }

    // Utility Functions
    updateDateTime() {
        const dateDisplay = document.getElementById('current-date');
        if (dateDisplay) {
            const now = new Date();
            const options = { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            };
            dateDisplay.textContent = now.toLocaleDateString('en-US', options);
        }
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: linear-gradient(45deg, #ff6b9d, #4ecdc4);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 50px;
            box-shadow: 0 4px 15px rgba(255, 107, 157, 0.4);
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
            font-weight: 500;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    createCelebrationEffect() {
        const colors = ['#ff6b9d', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffd700'];
        
        for (let i = 0; i < 20; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                top: 50%;
                left: 50%;
                border-radius: 50%;
                pointer-events: none;
                z-index: 10000;
                animation: confetti 2s ease-out forwards;
            `;
            
            confetti.style.setProperty('--random-x', (Math.random() - 0.5) * 200 + 'px');
            confetti.style.setProperty('--random-y', (Math.random() - 0.5) * 200 + 'px');
            
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 2000);
        }
    }

    toggleTheme() {
        const body = document.body;
        const themeToggle = document.getElementById('theme-toggle');
        const currentTheme = body.style.background;
        
        if (currentTheme.includes('linear-gradient(135deg, #1a1a2e')) {
            body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            if (themeToggle) themeToggle.textContent = '🌙';
        } else {
            body.style.background = 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)';
            if (themeToggle) themeToggle.textContent = '☀️';
        }
    }
}

// Initialize the application
window.app = new DreamScapeJournal();

// Add sparkle effect on clicks
document.addEventListener('click', (e) => {
    const sparkle = document.createElement('div');
    sparkle.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        color: #ffd700;
        font-size: 16px;
        pointer-events: none;
        z-index: 10000;
        animation: sparkleEffect 1s ease-out forwards;
        left: ${e.clientX - 10}px;
        top: ${e.clientY - 10}px;
    `;
    sparkle.textContent = '✨';
    document.body.appendChild(sparkle);
    
    setTimeout(() => sparkle.remove(), 1000);
});