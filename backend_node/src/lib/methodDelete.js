const methodDelete = (table,where) => {
    const sqlQuerySelect = `
        DELETE FROM ${table}
        WHERE ${where}
    `
    return sqlQuerySelect;
}
module.exports = methodDelete;