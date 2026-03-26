import {NextResponse} from "next/server";

// Update the data everytime the page refreshes.
export const dynamic = "force-dynamic";

const MBTA_API_KEY = process.env.MBTA_API_KEY;

export async function GET(request:Request): Promise<NextResponse>{

    // Using String destruction, extract search parameters from the URL
    const {searchParams} = new URL(request.url);

    // Get the value of the 'route' parameter from the query string
    const route = searchParams.get("route");

    // If no 'route' parameter is provided, return a 400 Bad Request error response
    if(!route){
        return NextResponse.json({error: "No [route] provided"}, {status:400});
    }

    // Make an API request to MBTA to fetch alert data for specified route.
    const res = await fetch(
        `https://api-v3.mbta.com/alerts?filter[route]=${route}&api_key=${MBTA_API_KEY}`
    );

    // If the API request fails (status code other than 200), return a 500 Internal Server Error response
    if(res.status !== 200){
        return NextResponse.json({error: "Failed to fetch data"}, {status:500});
    }

    // Parse the JSON data from the API response
    const data = await res.json();

    // Return the parsed data in the response as JSON
    return NextResponse.json(data);
}