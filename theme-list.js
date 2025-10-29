const theme_list = [
    {
        title: "Sea bed",
        directory: "./seabed/"
    },
    {
        title: "Abstract Pixel",
        directory: "./abstract-pixel/"
    },
    {
        title: "Purple Love",
        directory: "./purple-love/"
    },
    {
        title: "Yellow Techno",
        directory: "./yellow-techno/"
    },
    {
        title: "Default",
        directory: "./default/"
    }
];


export const themeList = (params) => {
    const {pwd} = params
    return theme_list
}