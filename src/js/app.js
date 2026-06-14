const Board = require('./Board');

class App {
    constructor() {
        this.board = new Board();
        this.draggedCard = null;
        this.draggedColumnId = null;
        this.draggedIndex = null;
        this.init();
    }

    init() {
        this.render();
        this.bindEvents();
    }

    render() {
        const boardContainer = document.getElementById('board');
        if (!boardContainer) return;

        boardContainer.innerHTML = '';

        this.board.getAllColumns().forEach(column => {
            const columnDiv = document.createElement('div');
            columnDiv.className = 'column';
            columnDiv.dataset.columnId = column.id;

            columnDiv.innerHTML = `
                <div class="column-header">${column.title}</div>
                <div class="cards-container" data-container="true"></div>
                <button class="add-card-btn">+ Добавить карточку</button>
            `;

            const cardsContainer = columnDiv.querySelector('.cards-container');

            column.cards.forEach((card, index) => {
                const cardDiv = document.createElement('div');
                cardDiv.className = 'card';
                cardDiv.dataset.cardId = card.id;
                cardDiv.dataset.index = index;
                cardDiv.textContent = card.text;
                cardDiv.draggable = true;

                const deleteBtn = document.createElement('button');
                deleteBtn.className = 'delete-card';
                deleteBtn.innerHTML = '✕';
                deleteBtn.onclick = (e) => {
                    e.stopPropagation();
                    if (confirm('Удалить карточку?')) {
                        this.board.deleteCard(column.id, card.id);
                        this.render();
                    }
                };
                cardDiv.appendChild(deleteBtn);

                cardDiv.ondragstart = (e) => {
                    this.draggedCard = cardDiv;
                    this.draggedColumnId = column.id;
                    this.draggedIndex = index;
                    e.dataTransfer.setData('text/plain', card.id);
                    cardDiv.classList.add('dragging');
                };

                cardDiv.ondragend = () => {
                    cardDiv.classList.remove('dragging');
                    this.draggedCard = null;
                    this.draggedColumnId = null;
                    this.draggedIndex = null;
                };

                cardsContainer.appendChild(cardDiv);
            });

            const addBtn = columnDiv.querySelector('.add-card-btn');
            addBtn.onclick = () => {
                const text = prompt('Введите текст карточки:');
                if (text && text.trim()) {
                    this.board.addCard(column.id, text);
                    this.render();
                }
            };

            boardContainer.appendChild(columnDiv);
        });
    }

    bindEvents() {
        document.body.ondragover = (e) => {
            const container = e.target.closest('.cards-container');
            if (container && this.draggedCard) {
                e.preventDefault();
                container.classList.add('drag-over');
            }
        };

        document.body.ondragleave = (e) => {
            const container = e.target.closest('.cards-container');
            if (container) {
                container.classList.remove('drag-over');
            }
        };

        document.body.ondrop = (e) => {
            const container = e.target.closest('.cards-container');
            if (container && this.draggedCard) {
                e.preventDefault();
                container.classList.remove('drag-over');

                const targetColumnId = parseInt(container.closest('.column').dataset.columnId);
                const targetCards = Array.from(container.children).filter(el => el.classList?.contains('card'));
                const mouseY = e.clientY;

                let targetIndex = targetCards.length;
                for (let i = 0; i < targetCards.length; i++) {
                    const rect = targetCards[i].getBoundingClientRect();
                    if (mouseY < rect.top + rect.height / 2) {
                        targetIndex = i;
                        break;
                    }
                }

                this.board.moveCard(this.draggedColumnId, this.draggedIndex, targetColumnId, targetIndex);
                this.render();
            }
        };
    }
}

module.exports = App;