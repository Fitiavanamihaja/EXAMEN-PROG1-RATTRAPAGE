function capitalizeNames(names){
    const result = [];
    for (let index = 0; index < names.length; index++) {
        const name = names[index];
        const lowerCaseName = name.toLowerCase();
        const firstLetter = lowerCaseName[0].toUpperCase();
        const restOfName = lowerCaseName.slice(1);
        const capitalizedName = firstLetter + restOfName;
        result.push(capitalizedName);
    }
    return result;
}