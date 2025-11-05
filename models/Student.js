module.exports = (sequelize, DataTypes) =>{
    const Student = sequelize.define("Student",{
        Name: {
            type: DataTypes.STRING,
            allowNull:false
        },

    })
    Student.associate = (models) => {
        Student.hasMany(models.Borrowing);
    };
    return Student
}
