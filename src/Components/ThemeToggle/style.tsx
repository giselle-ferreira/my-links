import styled from "styled-components"

export const Button = styled.button`
    position: absolute;
    top: 1.1em;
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
    cursor: pointer;
    transition: color 0.2s ease, border-color 0.2s ease, background-color 0.25s ease;

    &:hover {
        color: var(--header-control-hover);
        border-color: var(--header-control-hover);
    }
`
