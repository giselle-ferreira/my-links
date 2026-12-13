import styled from "styled-components";
import { CARDS_ROW_WIDTH, CARDS_ROW_WIDTH_TWO } from "../../styles/layout";
import { vars } from "../../styles/theme";

export const Container = styled.div`
    
    section {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        margin-top: 2em;
        font-size: .9em;
        line-height: 1.3em;
        color: ${vars.textMuted};
    }

    div {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        font-size: 1em;
        width: calc(100% - 2rem);
        max-width: ${CARDS_ROW_WIDTH};
        text-align: justify;
        hyphens: auto;
        margin: 2.1em auto;
        gap: 1em;

        @media (max-width: ${CARDS_ROW_WIDTH}) {
            max-width: ${CARDS_ROW_WIDTH_TWO};
        }
    }
`;
