const Card = require('./Card');

class Column {
    constructor(id, title) {
        this.id = id;
        this.title = title;
        this.cards = [];
        this.nextCardId = 1;
    }

    addCard(text) {
        const card = new Card(this.nextCardId++, text);
        this.cards.push(card);
        return card;
    }

    deleteCard(cardId) {
        const index = this.cards.findIndex(c => c.id === cardId);
        if (index !== -1) {
            this.cards.splice(index, 1);
            return true;
        }
        return false;
    }

    getCard(cardId) {
        return this.cards.find(c => c.id === cardId);
    }

    insertCardAt(index, card) {
        this.cards.splice(index, 0, card);
    }

    removeCard(cardId) {
        const index = this.cards.findIndex(c => c.id === cardId);
        if (index !== -1) {
            const card = this.cards[index];
            this.cards.splice(index, 1);
            return card;
        }
        return null;
    }
}

module.exports = Column;