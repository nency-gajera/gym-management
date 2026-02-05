export type gymsData = {
    id: number,
    name: string,
    city: string,
    address: string,
    phone: string,
    hours: string
}

export const GYMS: gymsData[] = [
    {
        id: 1,
        name: "WorldFit Downtwon",
        city: "New York",
        address: "123 7th Ave",
        phone: "212-555-0101",
        hours: "5am - 11pm"
    },
    {
        id: 2,
        name: "WorldFit UpTwon",
        city: "New York",
        address: "55 Broadway",
        phone: "212-555-0202",
        hours: "6am - 10pm"
    },
    {
        id: 3,
        name: "WorldFit Santa Monica",
        city: "Santa Monica",
        address: "Ocean Dr 9",
        phone: "310-555-0303",
        hours: "5am - 10pm"
    },
    {
        id: 4,
        name: "WorldFit Bangalore",
        city: "Bangalore",
        address: "MG Road 12",
        phone: "+91-80-555-0404",
        hours: "5am - 11pm"
    }
];