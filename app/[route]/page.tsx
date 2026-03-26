"use client";

import {useParams} from "next/navigation";
import useSWR from "swr";
import AlertCard from "../components/alertCard";
import styled from "styled-components";
import {Alert} from "@/app/interfaces/alert";

const AlertContentWrapper = styled.main`
    width: 80vw;
    margin: auto;
`;

const RouteName = styled.h1`
    color: black;
    font-size: 45px;
    margin: 1% 0;
`;

const AlertCardsContainer = styled.div<{$route: string}>`
    display: flex;
    flex-flow: row wrap;
    border: black 5px solid;
    background-color: ${(props) => {
        if (props.$route === "Red" || props.$route === "Mattapan") return "#DA291C";
        if (props.$route === "Blue") return "#003DA5";
        if (props.$route === "Orange") return "#ED8B00";
        if (props.$route === "Green-B" || props.$route === "Green-C" || props.$route === "Green-D" || props.$route === "Green-E") return "#00843D";
    }};
`;

export default function RoutePage() {

    const params = useParams();

    // Fetch alert data with SWR
    const {data, error} = useSWR(`/api/getAlertData?route=${params.route}`,
        (url) =>
            fetch(url)
                .then((res) => res.json())
    );



    // Handle error and loading states
    if (error) return <div>Failed to load</div>;
    if (!data) return <div>Loading...</div>;

    // If there is data, get the attributes otherwise an empty array.
    const alerts = data?.data || [];

    // If no alerts in the data
    if (alerts.length === 0) {
        return (
            <AlertContentWrapper>
                <RouteName>{params.route}</RouteName>
                <h3>No alerts at this time!</h3>
            </AlertContentWrapper>
        );
    }

    return (
        <AlertContentWrapper>

            <RouteName>{params.route}</RouteName>
            <AlertCardsContainer $route={String(params.route)}>
                {
                    alerts.map((alert:Alert, i: number) =>
                        (
                            <AlertCard
                                key={i}
                                lifecycle={alert.attributes.lifecycle}
                                severity={alert.attributes.severity}
                                timeframe={alert.attributes.timeframe}
                                header={alert.attributes.header}
                                description={alert.attributes.description}
                            />
                        )
                    )
                }
            </AlertCardsContainer>
        </AlertContentWrapper>
    );
}

