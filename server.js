const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(
    "mongodb://Admin:Natox2760@ac-jnswzbu-shard-00-00.a6n3lhs.mongodb.net:27017,...",
    { dbName: "ofertaLab" }
).then(() => console.log("Conectado a Atlas"))
 .catch(err => console.log("Error conexión", err));


const Oferta          = require("./models/Oferta");
const Tecnologia      = require("./models/Tecnologia");
const OfertaTecnologia = require("./models/OfertaTecnologia");

const mongoose = require("mongoose");
module.exports = mongoose.model("Oferta", new mongoose.Schema({
    id_oferta:          Number,
    empresa:            String,
    salario:            Number,
    cargo:              String,
    modalidad:          String,
    tiempo_experiencia: Number,
    ciudad:             String,
    nivel:              String,
    idioma_requerido:   String,
    detalles:           String,
    enlace:             String
}));

const mongoose = require("mongoose");
module.exports = mongoose.model("Tecnologia", new mongoose.Schema({
    id_tecnologia: Number,
    nombre:        String
}));

const mongoose = require("mongoose");
module.exports = mongoose.model("OfertaTecnologia", new mongoose.Schema({
    id_oferta:     Number,
    id_tecnologia: Number
}));

app.post("/oferta", async (req, res) => {
    try {
        const data = req.body;
        const ultimaOferta = await Oferta.findOne().sort({ id_oferta: -1 });
        const idOferta = ultimaOferta ? ultimaOferta.id_oferta + 1 : 1;

        const oferta = await Oferta.create({
            id_oferta:          idOferta,
            empresa:            data.empresa,
            salario:            data.salario,
            cargo:              data.cargo,
            modalidad:          data.modalidad,
            tiempo_experiencia: data.tiempo_experiencia,
            ciudad:             data.ciudad,
            nivel:              data.nivel,
            idioma_requerido:   data.idioma_requerido,
            detalles:           data.detalles,
            enlace:             data.enlace,
        });

        for (const nombreTec of data.tecnologias) {
            let tecnologia = await Tecnologia.findOne({ nombre: nombreTec });
            if (!tecnologia) {
                const ultimaTec = await Tecnologia.findOne().sort({ id_tecnologia: -1 });
                const nuevoId = ultimaTec ? ultimaTec.id_tecnologia + 1 : 1;
                tecnologia = await Tecnologia.create({ id_tecnologia: nuevoId, nombre: nombreTec });
            }
            await OfertaTecnologia.create({
                id_oferta:     idOferta,
                id_tecnologia: tecnologia.id_tecnologia
            });
        }

        res.status(201).json({ mensaje: "Oferta registrada exitosamente" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: error.message });
    }
});

app.listen(3000, () => console.log("Servidor iniciado en puerto 3000"));