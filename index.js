const express = require("express");
const mongoose = require("mongoose");

const app = express();

/* conectar con MongoDB */
mongoose.connect("mongodb://localhost:27017/festivos")
.then(() => console.log("Conectado a MongoDB"))
.catch(err => console.log(err));

/* modelo de festivo */
const Festivo = mongoose.model("festivos", {
  dia: Number,
  mes: Number,
  nombre: String,
  tipo: String
});

/* endpoint */
app.get("/api/festivos/verificar/:anio/:mes/:dia", async (req, res) => {

  const { mes, dia } = req.params;

  const festivo = await Festivo.findOne({
    dia: parseInt(dia),
    mes: parseInt(mes)
  });

  if (festivo) {
    res.json({
      mensaje: "Es festivo",
      festivo: festivo.nombre
    });
  } else {
    res.json({
      mensaje: "No es festivo"
    });
  }

});

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});