import styled from "styled-components"

export const Button = styled.button`
    position: absolute;
    top: 4.1em;
    right: 1.1em;
    z-index: 3;
    display: grid;
    place-items: center;
    font-size: inherit;
    width: 2.4em;
    height: 2.4em;
    border-radius: 999px;
    background: var(--header-control-bg);
    border: 1px solid var(--header-control-border);
    color: var(--header-text);
    font-weight: 700;
    letter-spacing: 0.04em;
    cursor: pointer;
    transition: color 0.2s ease, border-color 0.2s ease, background-color 0.25s ease;

    span {
        font-size: 0.78em;
        line-height: 1;
    }

    &:hover {
        color: var(--header-control-hover);
        border-color: var(--header-control-hover);
    }
`
