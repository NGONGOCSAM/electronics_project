const methodPost = (table, object) => {
    let sqlQuerySelect, checkValue;
    let listColumn = [], listValue = [];

    const convertOject = Object.entries(object);

    for (let a = 0; a < convertOject.length; a++){
        const [column, value] = convertOject[a];
        checkValue = typeof value === 'string' ? `'${value}'` : value;
        
        listColumn.push(column);
        listValue.push(checkValue);

        sqlQuerySelect = `
            INSERT INTO ${table} (${listColumn.join(", ")}) 
            VALUES (${listValue.join(", ")})
        `
    }
    return sqlQuerySelect;
}
module.exports = methodPost;