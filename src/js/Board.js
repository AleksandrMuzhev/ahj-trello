const Column = require('./Column');

const STORAGE_KEY = 'trello-board';

class Board {
    constructor() {
        this.columns = [];
        this.loadFromStorage();
    }

    initDefaultColumns() {
        this.columns = [
            new Column(1, '📋 TODO'),
            new Column(2, '🔄 IN PROGRESS'),
            new Column(3, '✅ DONE')
        ];
        // Добавим примеры карточек
        this.columns[0].addCard('Изучить JavaScript');
        this.columns[0].addCard('Настроить Webpack');
        this.columns[1].addCard('Написать Trello Clone');
        this.columns[2].addCard('Сдать домашнее задание');
        this.saveToStorage();
    }

    saveToStorage() {
        const data = {
            columns: this.columns.map(col => ({
                id: col.id,
                title: col.title,
                cards: col.cards.map(card => ({
                    id: card.id,
                    text: card.text
                })),
                nextCardId: col.nextCardId
            }))
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }

    loadFromStorage() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                const data = JSON.parse(saved);
                this.columns = data.columns.map(colData => {
                    const column = new Column(colData.id, colData.title);
                    column.cards = colData.cards.map(cardData => ({
                        id: cardData.id,
                        text: cardData.text
                    }));
                    column.nextCardId = colData.nextCardId;
                    return column;
                });
            } catch (e) {
                console.error('Error loading from storage', e);
                this.initDefaultColumns();
            }
        } else {
            this.initDefaultColumns();
        }
    }

    addCard(columnId, text) {
        const column = this.columns.find(c => c.id === columnId);
        if (column && text.trim()) {
            const card = column.addCard(text.trim());
            this.saveToStorage();
            return card;
        }
        return null;
    }

    deleteCard(columnId, cardId) {
        const column = this.columns.find(c => c.id === columnId);
        if (column) {
            column.deleteCard(cardId);
            this.saveToStorage();
            return true;
        }
        return false;
    }

    moveCard(fromColumnId, fromIndex, toColumnId, toIndex) {
        const fromColumn = this.columns.find(c => c.id === fromColumnId);
        const toColumn = this.columns.find(c => c.id === toColumnId);

        if (!fromColumn || !toColumn) return false;

        const card = fromColumn.removeCard(fromColumn.cards[fromIndex]?.id);
        if (card) {
            toColumn.insertCardAt(toIndex, card);
            this.saveToStorage();
            return true;
        }
        return false;
    }

    getAllColumns() {
        return this.columns;
    }
}

module.exports = Board;