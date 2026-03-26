import styled from "styled-components";
import {AlertAttributes} from "@/app/interfaces/alert";

const AlertCardWrapper = styled.div`
    display: flex;
    flex-direction: column;
    padding: 1rem;
    border: 1px solid black;
    margin: 1rem;
    width: 350px;
    border-radius: 10px;
    background-color: white;
`;

const StyledH3 = styled.h3`
    font-family: "Lucida Console", "Courier New", monospace;
    padding: 5% 0;
`;

const StyledH2 = styled.h2`
    padding: 5% 0;
`;

const StyledH4 = styled.h4`
    // create new lines using:
    //https://stackoverflow.com/questions/77441139/how-to-create-a-line-break-within-a-string-being-passed-to-a-component-in-next-j
    white-space: pre-line;
    font-size: 18px;
    font-family: "Times New Roman", Times, serif;
    padding: 5% 0;
`;

export default function AlertCard(props:AlertAttributes){
    return (
        <AlertCardWrapper className="alert-card">
            <StyledH3>{props.lifecycle} : {props.timeframe}</StyledH3>
            <StyledH2>{props.header}</StyledH2>
            <StyledH4>Impact Severity: {props.severity}</StyledH4>
            <StyledH4>{props.description}</StyledH4>
        </AlertCardWrapper>
    );
}