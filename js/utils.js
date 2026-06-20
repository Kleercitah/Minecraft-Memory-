

const utils = {

    // ────────────────────────────────────────────────────────
    //  ✅ Ya implementada — no la toques
    //  (La mezclaste en clase — aquí viene lista)
    // ────────────────────────────────────────────────────────

    shuffleCards: (cardsArray) => {
        const pool = [...cardsArray, ...cardsArray];
        return pool.sort(() => Math.random() - 0.5);
    },


    // ────────────────────────────────────────────────────────
    //  🎫 TICKET 1 — logGameAction: Rest Parameters
    // ────────────────────────────────────────────────────────

    logGameAction: (actionType, ...details) => {

        console.log(
            `%c[MC-ENGINE] ${actionType}`,
            'color: #55ff55; font-weight: bold;',
            ...details
        );
    }

};