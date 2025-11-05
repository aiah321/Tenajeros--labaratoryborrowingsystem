module.exports = (sequelize, DataTypes) =>{
    const Item = sequelize.define("Item",{
        Name: {
            type: DataTypes.STRING,
            allowNull:false
        },
    });
     Item.associate = (models) => {
        Item.hasMany(models.Borrowing);
     };
    return Item 
}
