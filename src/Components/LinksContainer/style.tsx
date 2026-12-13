import styled from 'styled-components'
import { CARD_GAP, CARD_SIZE, CARDS_ROW_WIDTH } from '../../styles/layout'
import { vars } from '../../styles/theme'

export const Container = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: ${CARD_GAP};
    margin: 2.5em auto 3.5em auto;
    flex-wrap: wrap;   
    width: 100%;
    max-width: ${CARDS_ROW_WIDTH}; 
`;

export const LinkBox = styled.a`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: ${CARD_SIZE};
    height: ${CARD_SIZE};
    background: ${vars.surfaceTranslucent};
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border: 1px solid ${vars.border};
    border-radius: 14px; 
    box-shadow: ${vars.cardShadow};
    transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;

    position: relative;

    &:hover {
        background: ${vars.surface};
        border-color: ${vars.accentBorder};
        transform: translateY(-3px);
        box-shadow: ${vars.cardShadowHover};
    }

    &:active {
        transform: scale(.97);
        box-shadow: inset 1px 1px 6px rgba(23, 22, 26, 0.12);
    }

    img {
        display: flex;
        justify-content: center;
        top: 2.3em;
        height: 2.4em;
        position: absolute;
        filter: ${vars.iconFilter};
        opacity: 0.85;
    }

    span {
        text-align: center;
        font-size: 13.5px;
        line-height: 18px;
        margin-top: 6em;
        position: absolute;
        margin-left: 1em;
        margin-right: 1em;
    }
;`
