export type classesData = {
    id: string,
    title: string,
    duration: string,
    level: string,
    desc: string
}

export const CLASSES : classesData[] = [
    {
        id: "c1",
        title: "HIIT Blast",
        duration: "45 mins",
        level: "Advanced",
        desc: "High intensity interval training."
    },
    {
        id: "c2",
        title: "Yoga Flow",
        duration: "60 mins",
        level: "All levels",
        desc: "Slow flow yoga to clam your mind."
    },
    {
        id: "c3",
        title: "Spin Class",
        duration: "45 mins",
        level: "Intermediate",
        desc: "Stationary bike class with intervals."
    }
];