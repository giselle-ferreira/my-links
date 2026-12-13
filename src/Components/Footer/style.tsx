import styled from "styled-components";
import { vars } from "../../styles/theme";

export const Container = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: .8em;
    margin: 6em auto 3em auto;
    color: ${vars.textMuted};

    img {
        padding: 0 .4em;
    }

    a {
        padding-left: .4em;
        text-decoration: underline;
    }
`
