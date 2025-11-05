module.exports = (sequelize, DataTypes) =>{
    const Borrowing = sequelize.define("Borrowing",{
        BorrowDate: {
            type: DataTypes.DATE,
            allowNull:false
        },
        ReturnDate: {
            type: DataTypes.DATE,
            allowNull:false
        }
    });
     Borrowing.associate = (models) => {
        Borrowing.belongsTo(models.Student);
        Borrowing.belongsTo(models.Item);
     };
    return Borrowing
}
