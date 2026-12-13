import styled from "styled-components"

export const Group = styled.div`
    position: absolute;
    top: 4.05em;
    right: 1.45em;
    z-index: 3;
    display: flex;
    flex-direction: column;
    gap: 0.55em;
`

export const FlagButton = styled.button`
    display: grid;
    place-items: center;
    width: 1.7em;
    height: 1.7em;
    padding: 0;
    overflow: hidden;
    border-radius: 999px;
    border: 1px solid var(--header-control-border);
    background: var(--header-control-bg);
    cursor: pointer;
    opacity: 0.5;
    transition: opacity 0.2s ease, transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;

    svg {
        display: block;
        width: 100%;
        height: 100%;
    }

    &:hover {
        opacity: 0.85;
        transform: scale(1.06);
    }

    &[aria-pressed="true"] {
        opacity: 1;
        border-color: var(--header-control-hover);
        box-shadow: 0 0 0 2px var(--header-control-hover);
    }
`
