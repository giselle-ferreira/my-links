import styled from "styled-components";
import { vars } from "../../styles/theme";

export const Container = styled.div`
    height: 9em;
    display: flex;
    justify-content: center;
    align-items: flex-end;
    z-index: 0;
    position: relative;    

    section {
        display: flex;
        flex-direction: column;
        justify-content: center;
        position: absolute;
        bottom: 3.45em;
        
        h1 {
            font-size: 1.2em;
            font-weight: 700;
            text-align: center;
            margin-bottom: 1.3em;
            color: var(--header-text);
        }
    }

    img {
        position: absolute;
        z-index: 1;
        bottom: -.7em;
        border-radius: 50%;
        box-shadow: 0 0 0 3px ${vars.header}, ${vars.avatarShadow};

        :hover {
            transform: scale(1.5);
            transition: all 0.3s ease-in-out;
        }
    }
`;

export const Backdrop = styled.div`
    position: absolute;
    inset: 0;
    background-color: ${vars.header};
    background-image: var(--header-gradient);
    border-radius: 0 0 1.4em 1.4em;
    filter: drop-shadow(0 8px 20px var(--header-shadow));
    z-index: -1;
    transition: background-color 0.25s ease;

    &::after {
        content: "";
        position: absolute;
        left: 50%;
        bottom: -1.5em;
        width: 110px;
        height: 110px;
        border-radius: 50%;
        background-color: ${vars.header};
        transform: translateX(-50%);
    }
`;
