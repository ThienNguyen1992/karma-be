cd server
npm init -y
npm install sequelize sequelize-cli mysql2
npx sequelize init




npx sequelize-cli init --cwd server
sequelize --version



npx sequelize-cli init --cwd server
npx sequelize-cli db:create --cwd server
npx sequelize-cli model:generate --name Product --attributes name:string,price:double --cwd server
npx sequelize-cli db:migrate --cwd server


## seed
npx sequelize-cli db:seed:all --cwd server --seeders-path seeders
