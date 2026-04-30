module.exports = (sequelize, Sequelize) => {
    const Dish = sequelize.define('Dish', {
        Name: Sequelize.DataTypes.STRING,
        Country: Sequelize.DataTypes.STRING, 
        Details: Sequelize.DataTypes.STRING, 
    },{
        timestamps: false,
        allowNull: false, 
        indexes: [
            {
                unique: true,
                fields: ['Name', 'Country']//the combination of name and country must be unique
            }
        ]        
    });
    // Dish.associate = function(models) {
    //     Hotel.hasMany(models.Room);
    //     Hotel.belongsToMany(models.User, {through: models.Rate})
    // };
	return Dish
}