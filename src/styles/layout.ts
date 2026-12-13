const CARD_SIZE_EM = 8.45
const CARD_GAP_EM = 1.3
const CARDS_COLUMNS = 3

export const CARD_SIZE = `${CARD_SIZE_EM}em`
export const CARD_GAP = `${CARD_GAP_EM}em`

/**
 * Largura de uma linha cheia de cards (3 colunas) e da linha com 2 colunas,
 * usadas como largura máxima do texto para manter o alinhamento com os links.
 */
export const CARDS_ROW_WIDTH = `${CARDS_COLUMNS * CARD_SIZE_EM + (CARDS_COLUMNS - 1) * CARD_GAP_EM}em`
export const CARDS_ROW_WIDTH_TWO = `${2 * CARD_SIZE_EM + CARD_GAP_EM}em`
