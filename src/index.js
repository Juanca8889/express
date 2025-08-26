import app from "./app.js";

const main = () => {
    app.listen(app.get("port"));
    console.log(`Server activo ${app.get("port")}`);
};

main();