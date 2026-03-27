"use client";

import styled from "styled-components";

import {useState} from "react";
import Link from "next/link";

const PageWrapper = styled.div`
    background-color: #cccccc;
    height: 100vh;
`;

const StyledDiv = styled.div`
    display: flex;
    flex-direction: column;
    background-color: white;
    margin: 13% 20%;
    border-radius: 8px;
`;

const StyledH1 = styled.h1`
    font-family: "Lucida Console", "Courier New", monospace;
    padding-bottom: 2%;
    background-color: white;
    font-size: 40px;
`;

const StyledH2 = styled.h2`
    font-family: "Lucida Console", "Courier New", monospace;
    padding: 2% 0;
    text-align: center;
`;

const StyledP = styled.p`
    font-family: "Lucida Console", "Courier New", monospace;
    background-color: white;
    text-align: center;
`;

const StyledInput = styled.input`
    font-family: "Lucida Console", "Courier New", monospace;
    background-color: white;
    margin: 2% 5%;
    padding: 1%;
`;

const StyledLink = styled(Link)`
    font-family: "Lucida Console", "Courier New", monospace;
    background-color: crimson;
    margin: 2% 40%;
    padding: 2%;
    color: white;
    text-decoration: none;
    font-weight: bolder;
    font-size: larger;
    border-radius: 5px;
    text-align: center;
`;

export default function Home() {
    const [route, setRoute] = useState("");

    return (
        <PageWrapper>
            <StyledH1>CS391 MBTA Alerts App</StyledH1>
            <StyledDiv>
                <StyledH2>Find the alerts for any MBTA Train or Subway route!</StyledH2>
                <StyledP>
                    Enter a Train or Subway route below to get the current alerts. <br/>
                    Please enter one of the following: <br/>
                    Red, Orange, Blue, Mattapan, Green-B, Green-C, Green-D, or Green-E
                </StyledP>
                <StyledInput type="text" value={route} placeholder="Enter route name" onChange={(e) => setRoute(e.target.value)} />
                <StyledLink href={`/${route}`}>Get Alerts</StyledLink>
            </StyledDiv>
        </PageWrapper>
    );
}
