export type gymItems = {
    id: number,
    name: string,
    price: string,
    img: string
}

export const items : gymItems[] = [
    {
        id: 1,
        name: "WorldFit T-Shirt",
        price: "$25",
        img: "./images/worldfit-tshirt.png"
    },
    {
        id: 2,
        name: "WorldFit Shaker Bottle",
        price: "$15",
        img: "./images/worldfit-bottle.png"
    },
    {
        id: 3,
        name: "WorldFit Hoodie",
        price: "$40",
        img: "./images/worldfit-hoddie.png"
    }
];